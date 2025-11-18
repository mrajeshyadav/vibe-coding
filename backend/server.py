from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Airport Management API", "status": "running"}

# Define Models
class Airline(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    code: str
    country: str

class AirlineCreate(BaseModel):
    name: str
    code: str
    country: str

class Gate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    gate_number: str
    terminal: str
    status: str = "available"  # available, occupied, maintenance

class GateCreate(BaseModel):
    gate_number: str
    terminal: str
    status: str = "available"

class GateStatusUpdate(BaseModel):
    status: str

class Flight(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    flight_number: str
    airline: str
    airline_code: str
    origin: str
    destination: str
    scheduled_departure: str
    scheduled_arrival: str
    actual_departure: Optional[str] = None
    actual_arrival: Optional[str] = None
    gate: Optional[str] = None
    terminal: Optional[str] = None
    aircraft_type: str
    status: str = "scheduled"  # scheduled, boarding, departed, arrived, delayed, cancelled
    passenger_count: int = 0
    flight_type: str  # arrival, departure
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class FlightCreate(BaseModel):
    flight_number: str
    airline: str
    airline_code: str
    origin: str
    destination: str
    scheduled_departure: str
    scheduled_arrival: str
    actual_departure: Optional[str] = None
    actual_arrival: Optional[str] = None
    gate: Optional[str] = None
    terminal: Optional[str] = None
    aircraft_type: str
    status: str = "scheduled"
    passenger_count: int = 0
    flight_type: str

class FlightUpdate(BaseModel):
    flight_number: Optional[str] = None
    airline: Optional[str] = None
    airline_code: Optional[str] = None
    origin: Optional[str] = None
    destination: Optional[str] = None
    scheduled_departure: Optional[str] = None
    scheduled_arrival: Optional[str] = None
    actual_departure: Optional[str] = None
    actual_arrival: Optional[str] = None
    gate: Optional[str] = None
    terminal: Optional[str] = None
    aircraft_type: Optional[str] = None
    status: Optional[str] = None
    passenger_count: Optional[int] = None
    flight_type: Optional[str] = None

class FlightStatusUpdate(BaseModel):
    status: str
    actual_departure: Optional[str] = None
    actual_arrival: Optional[str] = None

# Airlines Routes
@api_router.post("/airlines", response_model=Airline)
async def create_airline(input: AirlineCreate):
    airline = Airline(**input.model_dump())
    doc = airline.model_dump()
    await db.airlines.insert_one(doc)
    return airline

@api_router.get("/airlines", response_model=List[Airline])
async def get_airlines():
    airlines = await db.airlines.find({}, {"_id": 0}).to_list(1000)
    return airlines

@api_router.delete("/airlines/{airline_id}")
async def delete_airline(airline_id: str):
    result = await db.airlines.delete_one({"id": airline_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Airline not found")
    return {"message": "Airline deleted successfully"}

# Gates Routes
@api_router.post("/gates", response_model=Gate)
async def create_gate(input: GateCreate):
    gate = Gate(**input.model_dump())
    doc = gate.model_dump()
    await db.gates.insert_one(doc)
    return gate

@api_router.get("/gates", response_model=List[Gate])
async def get_gates():
    gates = await db.gates.find({}, {"_id": 0}).to_list(1000)
    return gates

@api_router.patch("/gates/{gate_id}/status", response_model=Gate)
async def update_gate_status(gate_id: str, input: GateStatusUpdate):
    result = await db.gates.find_one_and_update(
        {"id": gate_id},
        {"$set": {"status": input.status}},
        return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Gate not found")
    result.pop("_id", None)
    return Gate(**result)

@api_router.delete("/gates/{gate_id}")
async def delete_gate(gate_id: str):
    result = await db.gates.delete_one({"id": gate_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Gate not found")
    return {"message": "Gate deleted successfully"}

# Flights Routes
@api_router.post("/flights", response_model=Flight)
async def create_flight(input: FlightCreate):
    flight = Flight(**input.model_dump())
    doc = flight.model_dump()
    await db.flights.insert_one(doc)
    return flight

@api_router.get("/flights", response_model=List[Flight])
async def get_flights(flight_type: Optional[str] = None, status: Optional[str] = None):
    query = {}
    if flight_type:
        query["flight_type"] = flight_type
    if status:
        query["status"] = status
    flights = await db.flights.find(query, {"_id": 0}).sort("scheduled_departure", 1).to_list(1000)
    return flights

@api_router.get("/flights/{flight_id}", response_model=Flight)
async def get_flight(flight_id: str):
    flight = await db.flights.find_one({"id": flight_id}, {"_id": 0})
    if not flight:
        raise HTTPException(status_code=404, detail="Flight not found")
    return Flight(**flight)

@api_router.put("/flights/{flight_id}", response_model=Flight)
async def update_flight(flight_id: str, input: FlightUpdate):
    update_data = {k: v for k, v in input.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    result = await db.flights.find_one_and_update(
        {"id": flight_id},
        {"$set": update_data},
        return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Flight not found")
    result.pop("_id", None)
    return Flight(**result)

@api_router.patch("/flights/{flight_id}/status", response_model=Flight)
async def update_flight_status(flight_id: str, input: FlightStatusUpdate):
    update_data = {"status": input.status}
    if input.actual_departure:
        update_data["actual_departure"] = input.actual_departure
    if input.actual_arrival:
        update_data["actual_arrival"] = input.actual_arrival
    
    result = await db.flights.find_one_and_update(
        {"id": flight_id},
        {"$set": update_data},
        return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Flight not found")
    result.pop("_id", None)
    return Flight(**result)

@api_router.delete("/flights/{flight_id}")
async def delete_flight(flight_id: str):
    result = await db.flights.delete_one({"id": flight_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Flight not found")
    return {"message": "Flight deleted successfully"}

# Dashboard Stats
@api_router.get("/dashboard/stats")
async def get_dashboard_stats():
    total_flights = await db.flights.count_documents({})
    departures_today = await db.flights.count_documents({"flight_type": "departure"})
    arrivals_today = await db.flights.count_documents({"flight_type": "arrival"})
    delayed_flights = await db.flights.count_documents({"status": "delayed"})
    active_gates = await db.gates.count_documents({"status": "occupied"})
    total_gates = await db.gates.count_documents({})
    total_airlines = await db.airlines.count_documents({})
    
    # Status breakdown
    scheduled = await db.flights.count_documents({"status": "scheduled"})
    boarding = await db.flights.count_documents({"status": "boarding"})
    departed = await db.flights.count_documents({"status": "departed"})
    arrived = await db.flights.count_documents({"status": "arrived"})
    cancelled = await db.flights.count_documents({"status": "cancelled"})
    
    return {
        "total_flights": total_flights,
        "departures_today": departures_today,
        "arrivals_today": arrivals_today,
        "delayed_flights": delayed_flights,
        "active_gates": active_gates,
        "total_gates": total_gates,
        "total_airlines": total_airlines,
        "status_breakdown": {
            "scheduled": scheduled,
            "boarding": boarding,
            "departed": departed,
            "arrived": arrived,
            "delayed": delayed_flights,
            "cancelled": cancelled
        }
    }

# Public Routes
@api_router.get("/public/flights")
async def get_public_flights(flight_type: Optional[str] = None):
    query = {}
    if flight_type:
        query["flight_type"] = flight_type
    flights = await db.flights.find(query, {"_id": 0}).sort("scheduled_departure", 1).to_list(100)
    return flights

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()