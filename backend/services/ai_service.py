import json

# In-memory storage fallback if Firebase isn't configured
db_mock = {
    "igg": [],
    "microbiome": [],
    "logs": [],
    "symptoms": []
}

def save_igg(data):
    db_mock["igg"].append(data)
    return {"status": "success", "message": "IGG data saved"}

def save_microbiome(data):
    db_mock["microbiome"].append(data)
    return {"status": "success", "message": "Microbiome data saved"}

def save_daily_log(data):
    db_mock["logs"].append(data)
    return {"status": "success", "message": "Daily log saved"}

def save_symptom(data):
    db_mock["symptoms"].append(data)
    return {"status": "success", "message": "Symptom saved"}

def analyze_user_data(user_id: str):
    # Retrieve user data
    user_igg = [x for x in db_mock["igg"] if x.userId == user_id]
    user_micro = [x for x in db_mock["microbiome"] if x.userId == user_id]
    user_logs = [x for x in db_mock["logs"] if x.userId == user_id]
    user_symptoms = [x for x in db_mock["symptoms"] if x.userId == user_id]

    trigger_foods = set()
    safe_foods = set()
    recommendations = []
    
    # Rule based AI logic
    for igg in user_igg:
        if igg.iggLevel.lower() == "high":
            trigger_foods.add(igg.foodName)
            recommendations.append(f"Avoid {igg.foodName} due to high IgG sensitivity.")
        else:
            safe_foods.add(igg.foodName)

    micro_score = 50
    for m in user_micro:
        if m.activityLevel.lower() == "poor":
            micro_score -= 10
            recommendations.append(f"Low activity of {m.bacteriaName}. Consider prebiotics.")
        elif m.activityLevel.lower() == "good":
            micro_score += 10
            
    # Symptom + Food mapping
    for sym in user_symptoms:
        if "milk" in sym.relatedFood.lower() and "bloating" in sym.symptom.lower():
            trigger_foods.add("Milk")
            trigger_foods.add("Dairy")
            recommendations.append("Dairy sensitivity detected from symptom logs. Limit milk.")
        if "wheat" in sym.relatedFood.lower() and "fatigue" in sym.symptom.lower():
            trigger_foods.add("Wheat")
            trigger_foods.add("Gluten")
            recommendations.append("Gluten issue detected from symptom logs. Limit wheat.")
            
        if sym.relatedFood:
            trigger_foods.add(sym.relatedFood)

    gut_health_score = max(0, min(100, micro_score + (len(safe_foods) * 5) - (len(trigger_foods) * 10)))
    
    if gut_health_score < 40:
        recommendations.append("Your gut health score is low. Focus on an anti-inflammatory diet.")
    elif gut_health_score > 75:
        recommendations.append("Your gut health score is excellent! Keep up the good work.")
        
    if not recommendations:
        recommendations.append("Please log more data to get precise personalized insights.")

    return {
        "userId": user_id,
        "triggerFoods": list(trigger_foods),
        "safeFoods": list(safe_foods),
        "gutHealthScore": gut_health_score,
        "recommendations": recommendations
    }

def generate_diet_plan(user_id: str):
    analysis = analyze_user_data(user_id)
    triggers = [t.lower() for t in analysis["triggerFoods"]]
    
    # Simple rule based generation
    b_options = ["Oatmeal with berries", "Scrambled eggs", "Green smoothie", "Gluten-free toast"]
    l_options = ["Quinoa salad", "Grilled chicken and rice", "Lentil soup", "Baked salmon"]
    d_options = ["Steak and sweet potato", "Tofu stir-fry", "Zucchini noodles", "Turkey meatballs"]
    s_options = ["Mixed nuts", "Apple slices", "Carrot sticks", "Greek yogurt"]
    
    # Filter triggers
    def filter_safe(options):
        safe_list = []
        for opt in options:
            if not any(t in opt.lower() for t in triggers):
                safe_list.append(opt)
        return safe_list if safe_list else ["Water (Consult Doctor)"]
        
    return {
        "userId": user_id,
        "breakfast": filter_safe(b_options)[0],
        "lunch": filter_safe(l_options)[0],
        "dinner": filter_safe(d_options)[0],
        "snacks": filter_safe(s_options)[0],
        "avoid": analysis["triggerFoods"]
    }
