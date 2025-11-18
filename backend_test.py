import requests
import sys
import json
from datetime import datetime, timezone

class AirportAPITester:
    def __init__(self, base_url="https://flight-master-17.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.created_ids = {
            'airlines': [],
            'gates': [],
            'flights': []
        }

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json() if response.text else {}
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_dashboard_stats(self):
        """Test dashboard stats endpoint"""
        return self.run_test("Dashboard Stats", "GET", "dashboard/stats", 200)

    def test_create_airline(self):
        """Test creating an airline"""
        airline_data = {
            "name": "Test Airways",
            "code": "TA",
            "country": "Test Country"
        }
        success, response = self.run_test("Create Airline", "POST", "airlines", 200, airline_data)
        if success and 'id' in response:
            self.created_ids['airlines'].append(response['id'])
        return success, response

    def test_get_airlines(self):
        """Test getting all airlines"""
        return self.run_test("Get Airlines", "GET", "airlines", 200)

    def test_create_gate(self):
        """Test creating a gate"""
        gate_data = {
            "gate_number": "A1",
            "terminal": "Terminal 1",
            "status": "available"
        }
        success, response = self.run_test("Create Gate", "POST", "gates", 200, gate_data)
        if success and 'id' in response:
            self.created_ids['gates'].append(response['id'])
        return success, response

    def test_get_gates(self):
        """Test getting all gates"""
        return self.run_test("Get Gates", "GET", "gates", 200)

    def test_update_gate_status(self):
        """Test updating gate status"""
        if not self.created_ids['gates']:
            print("⚠️  Skipping gate status update - no gates created")
            return False, {}
        
        gate_id = self.created_ids['gates'][0]
        status_data = {"status": "occupied"}
        return self.run_test("Update Gate Status", "PATCH", f"gates/{gate_id}/status", 200, status_data)

    def test_create_flight(self):
        """Test creating a flight"""
        flight_data = {
            "flight_number": "TA001",
            "airline": "Test Airways",
            "airline_code": "TA",
            "origin": "NYC",
            "destination": "LAX",
            "scheduled_departure": "2024-12-20T10:00:00Z",
            "scheduled_arrival": "2024-12-20T13:00:00Z",
            "gate": "A1",
            "terminal": "Terminal 1",
            "aircraft_type": "Boeing 737",
            "status": "scheduled",
            "passenger_count": 150,
            "flight_type": "departure"
        }
        success, response = self.run_test("Create Flight", "POST", "flights", 200, flight_data)
        if success and 'id' in response:
            self.created_ids['flights'].append(response['id'])
        return success, response

    def test_get_flights(self):
        """Test getting all flights"""
        return self.run_test("Get All Flights", "GET", "flights", 200)

    def test_get_flights_by_type(self):
        """Test getting flights by type"""
        success1, _ = self.run_test("Get Departure Flights", "GET", "flights", 200, params={"flight_type": "departure"})
        success2, _ = self.run_test("Get Arrival Flights", "GET", "flights", 200, params={"flight_type": "arrival"})
        return success1 and success2, {}

    def test_get_single_flight(self):
        """Test getting a single flight"""
        if not self.created_ids['flights']:
            print("⚠️  Skipping single flight get - no flights created")
            return False, {}
        
        flight_id = self.created_ids['flights'][0]
        return self.run_test("Get Single Flight", "GET", f"flights/{flight_id}", 200)

    def test_update_flight(self):
        """Test updating a flight"""
        if not self.created_ids['flights']:
            print("⚠️  Skipping flight update - no flights created")
            return False, {}
        
        flight_id = self.created_ids['flights'][0]
        update_data = {
            "passenger_count": 180,
            "gate": "B2"
        }
        return self.run_test("Update Flight", "PUT", f"flights/{flight_id}", 200, update_data)

    def test_update_flight_status(self):
        """Test updating flight status"""
        if not self.created_ids['flights']:
            print("⚠️  Skipping flight status update - no flights created")
            return False, {}
        
        flight_id = self.created_ids['flights'][0]
        status_data = {
            "status": "boarding",
            "actual_departure": "2024-12-20T10:15:00Z"
        }
        return self.run_test("Update Flight Status", "PATCH", f"flights/{flight_id}/status", 200, status_data)

    def test_public_flights(self):
        """Test public flights endpoint"""
        success1, _ = self.run_test("Public All Flights", "GET", "public/flights", 200)
        success2, _ = self.run_test("Public Departure Flights", "GET", "public/flights", 200, params={"flight_type": "departure"})
        success3, _ = self.run_test("Public Arrival Flights", "GET", "public/flights", 200, params={"flight_type": "arrival"})
        return success1 and success2 and success3, {}

    def cleanup_test_data(self):
        """Clean up created test data"""
        print("\n🧹 Cleaning up test data...")
        
        # Delete flights
        for flight_id in self.created_ids['flights']:
            self.run_test(f"Delete Flight {flight_id}", "DELETE", f"flights/{flight_id}", 200)
        
        # Delete gates
        for gate_id in self.created_ids['gates']:
            self.run_test(f"Delete Gate {gate_id}", "DELETE", f"gates/{gate_id}", 200)
        
        # Delete airlines
        for airline_id in self.created_ids['airlines']:
            self.run_test(f"Delete Airline {airline_id}", "DELETE", f"airlines/{airline_id}", 200)

def main():
    print("🚀 Starting Airport Management API Tests")
    print("=" * 50)
    
    tester = AirportAPITester()
    
    # Test sequence
    test_results = []
    
    # Basic API tests
    test_results.append(tester.test_root_endpoint())
    test_results.append(tester.test_dashboard_stats())
    
    # Airlines tests
    test_results.append(tester.test_create_airline())
    test_results.append(tester.test_get_airlines())
    
    # Gates tests
    test_results.append(tester.test_create_gate())
    test_results.append(tester.test_get_gates())
    test_results.append(tester.test_update_gate_status())
    
    # Flights tests
    test_results.append(tester.test_create_flight())
    test_results.append(tester.test_get_flights())
    test_results.append(tester.test_get_flights_by_type())
    test_results.append(tester.test_get_single_flight())
    test_results.append(tester.test_update_flight())
    test_results.append(tester.test_update_flight_status())
    
    # Public API tests
    test_results.append(tester.test_public_flights())
    
    # Cleanup
    tester.cleanup_test_data()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"❌ {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())