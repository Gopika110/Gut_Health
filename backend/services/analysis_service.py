from .storage_service import storage

class AnalysisService:
    @staticmethod
    def calculate_gut_health_score(data):
        score = 100
        
        # Deduct for symptoms
        for symptom_log in data['symptoms']:
            for s in symptom_log.symptoms:
                if s.severity == "High":
                    score -= 10
                elif s.severity == "Medium":
                    score -= 5
                else:
                    score -= 2
        
        # Deduct for high IgG foods
        if data['igg']:
            for food in data['igg'].foods:
                if food.level == "High":
                    score -= 5
                elif food.level == "Medium":
                    score -= 2
        
        # Ensure score is within 0-100
        return max(0, min(100, score))

    @staticmethod
    def identify_triggers(data):
        triggers = set()
        
        # Rule 1: High IgG level
        if data['igg']:
            for food in data['igg'].foods:
                if food.level == "High":
                    triggers.add(food.name)
        
        # Rule 2: Combine Food Intake with Symptoms (Rule-based simulation)
        # For simplicity, if a food was eaten and symptoms are high, we flag it if it's in a suspect list
        suspect_map = {
            "Milk": "bloating",
            "Wheat": "fatigue",
            "Cheese": "acidity",
            "Bread": "bloating",
            "Yogurt": "bloating"
        }
        
        recent_foods = []
        for log in data['logs']:
            recent_foods.extend(log.breakfast + log.lunch + log.dinner + (log.snacks or []))
        
        recent_symptoms = []
        for slog in data['symptoms']:
            recent_symptoms.extend([s.name.lower() for s in slog.symptoms])
            
        for food in recent_foods:
            if food in suspect_map:
                related_symptom = suspect_map[food]
                if related_symptom in recent_symptoms:
                    triggers.add(food)
                    
        return list(triggers)

    @staticmethod
    def generate_recommendations(score, triggers):
        if score < 50:
            rec = "Your gut health score is low. Focus on eliminating triggers and consult a nutritionist. Increase fiber and probiotics."
        elif score < 80:
            rec = "Moderate gut health. Try to reduce the identified trigger foods and monitor symptoms closely."
        else:
            rec = "Good gut health! Maintain your current diet and keep up the healthy lifestyle."
            
        if triggers:
            rec += f" Specifically, try to avoid: {', '.join(triggers)}."
            
        return rec

    @classmethod
    def analyze_all(cls):
        data = storage.get_all_data()
        triggers = cls.identify_triggers(data)
        score = cls.calculate_gut_health_score(data)
        recs = cls.generate_recommendations(score, triggers)
        
        # Safe foods (dummy list minus triggers)
        common_safe = ["Rice", "Quinoa", "Chicken", "Fish", "Spinach", "Carrots", "Bananas", "Apples"]
        safe_foods = [f for f in common_safe if f not in triggers]
        
        return {
            "triggerFoods": triggers,
            "safeFoods": safe_foods,
            "gutHealthScore": score,
            "recommendations": recs
        }

    @classmethod
    def get_diet_plan(cls):
        analysis = cls.analyze_all()
        safe = analysis['safeFoods']
        
        # Simplified generation
        return {
            "breakfast": [f"{safe[0] if len(safe)>0 else 'Oats'} with fruit", "Green Tea"],
            "lunch": [f"{safe[1] if len(safe)>1 else 'Rice'} with grilled vegetables", "Lentil soup"],
            "dinner": [f"Steamed {safe[2] if len(safe)>2 else 'Chicken'}", "Salad"],
            "status": "Personalized based on your sensitivities"
        }
