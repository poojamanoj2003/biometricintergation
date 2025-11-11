const Recommendation = require('../models/dashboardSchema');

exports.getRecommendations = async (req, res) => {
  try {
    // Demo user data (later you can replace this with req.user)
    const user = {
      id: '672f4a34b7b1a1f0c97f1234',
      age: 24,
      gender: 'female',
      weight: 60,
      height: 165,
      goal: 'Weight Loss',
      activityLevel: 'moderate',
    };

    let workoutPlan = [];
    let mealPlan = [];
    let mindfulnessTips = [];

    // ----------------------------- WORKOUT RECOMMENDATION -----------------------------
    if (user.goal === 'Weight Loss') {
      workoutPlan = [
        {
          day: 'Day 1',
          type: 'Cardio + Stretch',
          exercises: [
            'Warm-up (5 min brisk walk)',
            'Jumping Jacks - 3 sets of 20 reps',
            'Burpees - 3 sets of 10 reps',
            'Mountain Climbers - 3 sets of 20 reps',
            'Cool down stretches (5 mins)',
          ],
        },
        {
          day: 'Day 2',
          type: 'Yoga & Core Strength',
          exercises: [
            'Sun Salutation (10 rounds)',
            'Plank - 3 sets of 30 sec',
            'Leg Raises - 3 sets of 15 reps',
            'Boat Pose - 3 sets of 20 sec',
          ],
        },
        {
          day: 'Day 3',
          type: 'Active Rest',
          exercises: [
            '20 mins Walking or Cycling',
            'Full body stretching',
            'Meditation (10 mins)',
          ],
        },
      ];
    }

    // ----------------------------- MEAL PLAN -----------------------------
    mealPlan = [
      'Breakfast: Oats or eggs with fruits',
      'Lunch: Brown rice + dal/chicken + salad',
      'Dinner: Soup + veggies',
      'Snacks: Nuts, fruits',
    ];

    // ----------------------------- MINDFULNESS -----------------------------
    mindfulnessTips = [
      'Meditate for 10 mins daily',
      'Practice gratitude journaling',
      'Avoid mobile 1 hour before bed',
    ];

    // ----------------------------- SAVE TO DB -----------------------------
    const newRecommendation = new Recommendation({
      userId: user.id,
      goal: user.goal,
      workoutPlan,
      mealPlan,
      mindfulnessTips,
    });

    await newRecommendation.save();

    res.json({
      message: 'AI Recommendation Generated & Saved Successfully ✅',
      data: newRecommendation,
    });
  } catch (error) {
    console.error('Error generating recommendations:', error);
    res
      .status(500)
      .json({ message: 'Error generating recommendations', error });
  }
};
