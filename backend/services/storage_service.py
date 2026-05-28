from .firebase_service import get_db

class StorageService:
    def __init__(self):
        self.db = get_db()
        # Fallback storage
        self._fallback_data = {
            "igg": None,
            "microbiome": None,
            "logs": [],
            "symptoms": []
        }

    def _save_to_firestore(self, collection, data):
        if self.db:
            try:
                self.db.collection(collection).add(data)
                return True
            except Exception as e:
                print(f"Firestore Save Error: {e}")
        return False

    def save_igg(self, data):
        dict_data = data.dict()
        if not self._save_to_firestore("iggReports", dict_data):
            self._fallback_data["igg"] = data

    def save_microbiome(self, data):
        dict_data = data.dict()
        if not self._save_to_firestore("microbiome", dict_data):
            self._fallback_data["microbiome"] = data

    def add_daily_log(self, data):
        dict_data = data.dict()
        if not self._save_to_firestore("dailyLogs", dict_data):
            self._fallback_data["logs"].append(data)

    def add_symptom_log(self, data):
        dict_data = data.dict()
        if not self._save_to_firestore("symptoms", dict_data):
            self._fallback_data["symptoms"].append(data)

    def get_all_data(self):
        # In a real app, you would fetch from Firestore based on user ID
        # For this demo, we return the latest state or fallback
        if self.db:
            try:
                # Logic to fetch latest from Firestore would go here
                pass
            except Exception as e:
                print(f"Firestore Fetch Error: {e}")
        
        return {
            "igg": self._fallback_data["igg"],
            "microbiome": self._fallback_data["microbiome"],
            "logs": self._fallback_data["logs"],
            "symptoms": self._fallback_data["symptoms"]
        }

# Global instance
storage = StorageService()
