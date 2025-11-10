// This data is structured to align with topics in the Kenyan CBC curriculum for Science and Technology.
// NOTE: A subject matter expert should verify this content for official educational use.

export const gameQuestions = [
  // Grade 1: Living and Non-Living Things
  { id: 'g1_bio_01', grade: 1, topic: 'Biology', type: 'quiz', question: 'Which of these is a living thing?', options: ['Stone', 'Plant', 'Chair', 'Book'], answer: 'Plant' },
  { id: 'g1_bio_02', grade: 1, topic: 'Biology', type: 'quiz', question: 'Which of these do plants need to grow?', options: ['Soda', 'Water', 'Juice', 'Milk'], answer: 'Water' },
  { id: 'g1_bio_03', grade: 1, topic: 'Biology', type: 'quiz', question: 'Which animal says "Moo"?', options: ['Goat', 'Dog', 'Cow', 'Cat'], answer: 'Cow' },
  { id: 'g1_bio_04', grade: 1, topic: 'Biology', type: 'quiz', question: 'A fish lives in ______.', options: ['The sky', 'A hole', 'Water', 'A nest'], answer: 'Water' },
  { id: 'g1_bio_05', grade: 1, topic: 'Biology', type: 'quiz', question: 'Which of these is NOT a living thing?', options: ['Tree', 'Goat', 'Car', 'Boy'], answer: 'Car' },

  // Grade 1: Weather
  { id: 'g1_ess_01', grade: 1, topic: 'Earth Science', type: 'quiz', question: 'What do you see in the sky on a sunny day?', options: ['Moon', 'Stars', 'Sun', 'Rain'], answer: 'Sun' },
  { id: 'g1_ess_02', grade: 1, topic: 'Earth Science', type: 'quiz', question: 'What falls from the clouds when it rains?', options: ['Stones', 'Water', 'Leaves', 'Sand'], answer: 'Water' },
  { id: 'g1_ess_03', grade: 1, topic: 'Earth Science', type: 'quiz', question: 'We wear heavy clothes on a ______ day.', options: ['Hot', 'Cold', 'Sunny', 'Calm'], answer: 'Cold' },
  { id: 'g1_ess_04', grade: 1, topic: 'Earth Science', type: 'quiz', question: 'What do we use to protect ourselves from rain?', options: ['A plate', 'An umbrella', 'A cup', 'A book'], answer: 'An umbrella' },
  { id: 'g1_ess_05', grade: 1, topic: 'Earth Science', type: 'quiz', question: 'A windy day has a lot of ______.', options: ['Sun', 'Stillness', 'Wind', 'Water'], answer: 'Wind' },
  
  // Grade 2: Parts of a Plant
  { id: 'g2_bio_01', grade: 2, topic: 'Biology', type: 'quiz', question: 'Which part of the plant is usually under the ground?', options: ['Leaf', 'Flower', 'Root', 'Stem'], answer: 'Root' },
  { id: 'g2_bio_02', grade: 2, topic: 'Biology', type: 'quiz', question: 'What is the function of the leaf?', options: ['Hold the plant up', 'Make food', 'Take in water', 'Grow into a fruit'], answer: 'Make food' },
  { id: 'g2_bio_03', grade: 2, topic: 'Biology', type: 'quiz', question: 'Which part holds the plant up straight?', options: ['Root', 'Stem', 'Flower', 'Fruit'], answer: 'Stem' },
  { id: 'g2_bio_04', grade: 2, topic: 'Biology', type: 'quiz', question: 'The colourful part of a plant that attracts insects is the ______.', options: ['Leaf', 'Root', 'Stem', 'Flower'], answer: 'Flower' },
  { id: 'g2_bio_05', grade: 2, topic: 'Biology', type: 'quiz', question: 'Which part of a plant takes in water and nutrients from the soil?', options: ['Flower', 'Leaf', 'Stem', 'Roots'], answer: 'Roots' },
  
  // Grade 2: States of Matter
  { id: 'g2_chem_01', grade: 2, topic: 'Chemistry', type: 'quiz', question: 'Water is a ______.', options: ['Solid', 'Liquid', 'Gas', 'Stone'], answer: 'Liquid' },
  { id: 'g2_chem_02', grade: 2, topic: 'Chemistry', type: 'quiz', question: 'Ice is a ______.', options: ['Liquid', 'Gas', 'Solid', 'Vapour'], answer: 'Solid' },
  { id: 'g2_chem_03', grade: 2, topic: 'Chemistry', type: 'quiz', question: 'Steam from a kettle is a ______.', options: ['Solid', 'Liquid', 'Gas', 'Ice'], answer: 'Gas' },
  { id: 'g2_chem_04', grade: 2, topic: 'Chemistry', type: 'quiz', question: 'Which of these is a solid?', options: ['Juice', 'Air', 'Book', 'Milk'], answer: 'Book' },
  { id: 'g2_chem_05', grade: 2, topic: 'Chemistry', type: 'quiz', question: 'If you heat ice, it turns into ______.', options: ['Stone', 'Water', 'Wood', 'Steam'], answer: 'Water' },

  // Grade 3: Our Senses
  { id: 'g3_bio_01', grade: 3, topic: 'Biology', type: 'quiz', question: 'We use our eyes to ______.', options: ['Hear', 'Taste', 'See', 'Smell'], answer: 'See' },
  { id: 'g3_bio_02', grade: 3, topic: 'Biology', type: 'quiz', question: 'We use our ears to ______.', options: ['See', 'Hear', 'Taste', 'Touch'], answer: 'Hear' },
  { id: 'g3_bio_03', grade: 3, topic: 'Biology', type: 'quiz', question: 'We use our nose to ______.', options: ['Smell', 'Taste', 'See', 'Hear'], answer: 'Smell' },
  { id: 'g3_bio_04', grade: 3, topic: 'Biology', type: 'quiz', question: 'We use our tongue to ______.', options: ['Touch', 'Smell', 'See', 'Taste'], answer: 'Taste' },
  { id: 'g3_bio_05', grade: 3, topic: 'Biology', type: 'quiz', question: 'We use our skin to ______.', options: ['Hear', 'Taste', 'Feel', 'Smell'], answer: 'Feel' },

  // Grade 3: Simple Machines
  { id: 'g3_phy_01', grade: 3, topic: 'Physics', type: 'quiz', question: 'Which of these helps us lift heavy things easily?', options: ['A rope', 'A lever', 'A stone', 'A box'], answer: 'A lever' },
  { id: 'g3_phy_02', grade: 3, topic: 'Physics', type: 'quiz', question: 'A see-saw is an example of a ______.', options: ['Wheel', 'Lever', 'Pulley', 'Screw'], answer: 'Lever' },
  { id: 'g3_phy_03', grade: 3, topic: 'Physics', type: 'quiz', question: 'What makes it easier to move a heavy box along the ground?', options: ['Pushing it', 'Lifting it', 'Using wheels', 'Breaking it'], answer: 'Using wheels' },
  { id: 'g3_phy_04', grade: 3, topic: 'Physics', type: 'quiz', question: 'A bottle opener makes opening a bottle easier. It is a ______.', options: ['Simple machine', 'Toy', 'Decoration', 'Kitchen tool'], answer: 'Simple machine' },
  { id: 'g3_phy_05', grade: 3, topic: 'Physics', type: 'quiz', question: 'Which simple machine is used to hold things together?', options: ['Lever', 'Wheel', 'Screw', 'Pulley'], answer: 'Screw' },

  // Grade 4: The Human Body Systems
  { id: 'g4_bio_01', grade: 4, topic: 'Biology', type: 'quiz', question: 'Which system helps us breathe?', options: ['Digestive', 'Respiratory', 'Circulatory', 'Skeletal'], answer: 'Respiratory' },
  { id: 'g4_bio_02', grade: 4, topic: 'Biology', type: 'quiz', question: 'The heart is part of the ______ system.', options: ['Skeletal', 'Digestive', 'Nervous', 'Circulatory'], answer: 'Circulatory' },
  { id: 'g4_bio_03', grade: 4, topic: 'Biology', type: 'quiz', question: 'Which system helps break down food?', options: ['Digestive', 'Respiratory', 'Skeletal', 'Nervous'], answer: 'Digestive' },
  { id: 'g4_bio_04', grade: 4, topic: 'Biology', type: 'quiz', question: 'The brain and nerves belong to which system?', options: ['Circulatory', 'Nervous', 'Digestive', 'Respiratory'], answer: 'Nervous' },
  { id: 'g4_bio_05', grade: 4, topic: 'Biology', type: 'quiz', question: 'What is the main function of the skeletal system?', options: ['To pump blood', 'To provide support and shape', 'To digest food', 'To help us think'], answer: 'To provide support and shape' },
  
  // Grade 4: Soil
  { id: 'g4_ess_01', grade: 4, topic: 'Earth Science', type: 'quiz', question: 'Which type of soil has the smallest particles and feels smooth?', options: ['Sand', 'Clay', 'Loam', 'Gravel'], answer: 'Clay' },
  { id: 'g4_ess_02', grade: 4, topic: 'Earth Science', type: 'quiz', question: 'Which soil is best for growing most plants?', options: ['Sand', 'Clay', 'Loam', 'Stones'], answer: 'Loam' },
  { id: 'g4_ess_03', grade: 4, topic: 'Earth Science', type: 'quiz', question: 'Soil with large particles that feels rough is called ______. ', options: ['Clay', 'Loam', 'Silt', 'Sand'], answer: 'Sand' },
  { id: 'g4_ess_04', grade: 4, topic: 'Earth Science', type: 'quiz', question: 'What is the top layer of the Earth where plants grow?', options: ['Rock', 'Water', 'Soil', 'Air'], answer: 'Soil' },
  { id: 'g4_ess_05', grade: 4, topic: 'Earth Science', type: 'quiz', question: 'Which of these is NOT a component of soil?', options: ['Water', 'Air', 'Minerals', 'Plastic'], answer: 'Plastic' },
  
  // Grade 5: Properties of Matter
  { id: 'g5_chem_01', grade: 5, topic: 'Chemistry', type: 'quiz', question: 'The amount of space an object takes up is its ______.', options: ['Weight', 'Mass', 'Volume', 'Density'], answer: 'Volume' },
  { id: 'g5_chem_02', grade: 5, topic: 'Chemistry', type: 'quiz', question: 'What happens to water when it boils?', options: ['It freezes', 'It evaporates', 'It melts', 'It condenses'], answer: 'It evaporates' },
  { id: 'g5_chem_03', grade: 5, topic: 'Chemistry', type: 'quiz', question: 'A substance that dissolves in a liquid is called ______.', options: ['Insoluble', 'A solution', 'Soluble', 'A solvent'], answer: 'Soluble' },
  { id: 'g5_chem_04', grade: 5, topic: 'Chemistry', type: 'quiz', question: 'Salt dissolving in water is an example of a ______ change.', options: ['Physical', 'Chemical', 'Permanent', 'Irreversible'], answer: 'Physical' },
  { id: 'g5_chem_05', grade: 5, topic: 'Chemistry', type: 'quiz', question: 'Which of these is a property of air?', options: ['It has a fixed shape', 'It has mass and occupies space', 'It is visible', 'It is a solid'], answer: 'It has mass and occupies space' },

  // Grade 5: Energy
  { id: 'g5_phy_01', grade: 5, topic: 'Physics', type: 'quiz', question: 'What is the main source of energy for the Earth?', options: ['Moon', 'Stars', 'Sun', 'Wind'], answer: 'Sun' },
  { id: 'g5_phy_02', grade: 5, topic: 'Physics', type: 'quiz', question: 'Energy from moving air is called ______ energy.', options: ['Solar', 'Wind', 'Water', 'Geothermal'], answer: 'Wind' },
  { id: 'g5_phy_03', grade: 5, topic: 'Physics', type: 'quiz', question: 'Which of these is a use of electrical energy?', options: ['Cooking with firewood', 'Lighting a bulb', 'Riding a bicycle', 'Burning a candle'], answer: 'Lighting a bulb' },
  { id: 'g5_phy_04', grade: 5, topic: 'Physics', type: 'quiz', question: 'A car in motion has what type of energy?', options: ['Potential', 'Kinetic', 'Chemical', 'Sound'], answer: 'Kinetic' },
  { id: 'g5_phy_05', grade: 5, topic: 'Physics', type: 'quiz', question: 'What type of energy is stored in a battery?', options: ['Kinetic', 'Light', 'Chemical', 'Heat'], answer: 'Chemical' },
  
  // Grade 6: Ecosystems
  { id: 'g6_bio_01', grade: 6, topic: 'Biology', type: 'quiz', question: 'An animal that eats only plants is called a ______.', options: ['Carnivore', 'Herbivore', 'Omnivore', 'Producer'], answer: 'Herbivore' },
  { id: 'g6_bio_02', grade: 6, topic: 'Biology', type: 'quiz', question: 'In a food chain, plants are known as ______.', options: ['Consumers', 'Producers', 'Decomposers', 'Carnivores'], answer: 'Producers' },
  { id: 'g6_bio_03', grade: 6, topic: 'Biology', type: 'quiz', question: 'Which of these is an example of a carnivore?', options: ['Cow', 'Goat', 'Lion', 'Rabbit'], answer: 'Lion' },
  { id: 'g6_bio_04', grade: 6, topic: 'Biology', type: 'quiz', question: 'All the living and non-living things in an area interacting with each other form an ______.', options: ['Environment', 'Ecosystem', 'Atmosphere', 'Community'], answer: 'Ecosystem' },
  { id: 'g6_bio_05', grade: 6, topic: 'Biology', type: 'quiz', question: 'What is the role of decomposers like fungi and bacteria?', options: ['To produce food', 'To eat other animals', 'To break down dead organisms', 'To provide sunlight'], answer: 'To break down dead organisms' },

  // Grade 6: Water Cycle
  { id: 'g6_ess_01', grade: 6, topic: 'Earth Science', type: 'quiz', question: 'The process of water turning into water vapour is called ______. ', options: ['Condensation', 'Precipitation', 'Evaporation', 'Collection'], answer: 'Evaporation' },
  { id: 'g6_ess_02', grade: 6, topic: 'Earth Science', type: 'quiz', question: 'When water vapour in the air cools down and turns back into liquid water, it is called ______.', options: ['Evaporation', 'Condensation', 'Precipitation', 'Runoff'], answer: 'Condensation' },
  { id: 'g6_ess_03', grade: 6, topic: 'Earth Science', type: 'quiz', question: 'Rain, snow, and hail are forms of ______. ', options: ['Condensation', 'Evaporation', 'Collection', 'Precipitation'], answer: 'Precipitation' },
  { id: 'g6_ess_04', grade: 6, topic: 'Earth Science', type: 'quiz', question: 'What is the main source of energy that drives the water cycle?', options: ['The Moon', 'The Sun', 'The Wind', 'The Earth\'s Core'], answer: 'The Sun' },
  { id: 'g6_ess_05', grade: 6, topic: 'Earth Science', type: 'quiz', question: 'Clouds are formed by which process?', options: ['Evaporation', 'Precipitation', 'Condensation', 'Collection'], answer: 'Condensation' },
  
  // Grade 7: The Solar System
  { id: 'g7_astro_01', grade: 7, topic: 'Astronomy', type: 'quiz', question: 'Which planet is known as the Red Planet?', options: ['Mars', 'Venus', 'Jupiter', 'Saturn'], answer: 'Mars' },
  { id: 'g7_astro_02', grade: 7, topic: 'Astronomy', type: 'quiz', question: 'What is the largest planet in our solar system?', options: ['Earth', 'Jupiter', 'Saturn', 'Neptune'], answer: 'Jupiter' },
  { id: 'g7_astro_03', grade: 7, topic: 'Astronomy', type: 'quiz', question: 'Which planet is closest to the Sun?', options: ['Mercury', 'Venus', 'Earth', 'Mars'], answer: 'Mercury' },
  { id: 'g7_astro_04', grade: 7, topic: 'Astronomy', type: 'quiz', question: 'What is the name of the star at the center of our solar system?', options: ['The Moon', 'Sirius', 'The Sun', 'Alpha Centauri'], answer: 'The Sun' },
  { id: 'g7_astro_05', grade: 7, topic: 'Astronomy', type: 'quiz', question: 'Which planet is famous for its rings?', options: ['Jupiter', 'Uranus', 'Mars', 'Saturn'], answer: 'Saturn' },

  // Grade 7: Acids, Bases, and Indicators
  { id: 'g7_chem_01', grade: 7, topic: 'Chemistry', type: 'quiz', question: 'Lemon juice is an example of an ______.', options: ['Acid', 'Base', 'Indicator', 'Salt'], answer: 'Acid' },
  { id: 'g7_chem_02', grade: 7, topic: 'Chemistry', type: 'quiz', question: 'A substance with a pH of 7 is considered ______.', options: ['Acidic', 'Basic', 'Neutral', 'Salty'], answer: 'Neutral' },
  { id: 'g7_chem_03', grade: 7, topic: 'Chemistry', type: 'quiz', question: 'Which of these is a property of a base?', options: ['Tastes sour', 'Feels soapy or slippery', 'Turns blue litmus paper red', 'Reacts with metals to produce hydrogen'], answer: 'Feels soapy or slippery' },
  { id: 'g7_chem_04', grade: 7, topic: 'Chemistry', type: 'quiz', question: 'What happens when an acid and a base react?', options: ['Neutralization', 'Evaporation', 'Condensation', 'Sublimation'], answer: 'Neutralization' },
  { id: 'g7_chem_05', grade: 7, topic: 'Chemistry', type: 'quiz', question: 'Baking soda mixed with water is an example of a weak ______. ', options: ['Acid', 'Base', 'Salt', 'Indicator'], answer: 'Base' },
  
  // Grade 8: Simple Circuits
  { id: 'g8_phy_01', grade: 8, topic: 'Physics', type: 'quiz', question: 'What provides the energy in a simple electrical circuit?', options: ['The bulb', 'The switch', 'The wire', 'The battery/cell'], answer: 'The battery/cell' },
  { id: 'g8_phy_02', grade: 8, topic: 'Physics', type: 'quiz', question: 'Which material is a good conductor of electricity?', options: ['Wood', 'Plastic', 'Copper', 'Rubber'], answer: 'Copper' },
  { id: 'g8_phy_03', grade: 8, topic: 'Physics', type: 'quiz', question: 'What is the function of a switch in a circuit?', options: ['To provide power', 'To light up', 'To open or close the circuit', 'To insulate the wires'], answer: 'To open or close the circuit' },
  { id: 'g8_phy_04', grade: 8, topic: 'Physics', type: 'quiz', question: 'A material that does NOT allow electricity to pass through is called an ______.', options: ['Conductor', 'Insulator', 'Semiconductor', 'Wire'], answer: 'Insulator' },
  { id: 'g8_phy_05', grade: 8, topic: 'Physics', type: 'quiz', question: 'For a bulb to light, the circuit must be ______.', options: ['Open', 'Broken', 'Short', 'Closed'], answer: 'Closed' },

  // Grade 8: The Periodic Table
  { id: 'g8_chem_01', grade: 8, topic: 'Chemistry', type: 'quiz', question: 'What is the chemical symbol for Oxygen?', options: ['O', 'Ox', 'Oy', 'Og'], answer: 'O' },
  { id: 'g8_chem_02', grade: 8, topic: 'Chemistry', type: 'quiz', question: 'What is the chemical symbol for Hydrogen?', options: ['H', 'Hy', 'He', 'Ho'], answer: 'H' },
  { id: 'g8_chem_03', grade: 8, topic: 'Chemistry', type: 'quiz', question: 'The symbol for Sodium is ______. ', options: ['S', 'So', 'Na', 'Sd'], answer: 'Na' },
  { id: 'g8_chem_04', grade: 8, topic: 'Chemistry', type: 'quiz', question: 'Which element is a noble gas?', options: ['Oxygen', 'Hydrogen', 'Helium', 'Carbon'], answer: 'Helium' },
  { id: 'g8_chem_05', grade: 8, topic: 'Chemistry', type: 'quiz', question: 'The symbol \'Fe\' stands for which element?', options: ['Fluorine', 'Iron', 'Francium', 'Lead'], answer: 'Iron' },

  // Grade 9: Forces and Motion
  { id: 'g9_phy_01', grade: 9, topic: 'Physics', type: 'quiz', question: 'What is the force that pulls objects towards the center of the Earth?', options: ['Friction', 'Magnetism', 'Gravity', 'Tension'], answer: 'Gravity' },
  { id: 'g9_phy_02', grade: 9, topic: 'Physics', type: 'quiz', question: 'The force that opposes motion between two surfaces in contact is called ______.', options: ['Gravity', 'Friction', 'Inertia', 'Momentum'], answer: 'Friction' },
  { id: 'g9_phy_03', grade: 9, topic: 'Physics', type: 'quiz', question: 'According to Newton\'s First Law, an object at rest stays at rest unless acted upon by a ______.', options: ['Force', 'Mass', 'Speed', 'Velocity'], answer: 'Force' },
  { id: 'g9_phy_04', grade: 9, topic: 'Physics', type: 'quiz', question: 'What is the unit of force?', options: ['Metre', 'Kilogram', 'Second', 'Newton'], answer: 'Newton' },
  { id: 'g9_phy_05', grade: 9, topic: 'Physics', type: 'quiz', question: 'Pressure is defined as ______ per unit area.', options: ['Mass', 'Force', 'Work', 'Energy'], answer: 'Force' },

  // Grade 9: Chemical Reactions
  { id: 'g9_chem_01', grade: 9, topic: 'Chemistry', type: 'quiz', question: 'Rusting of iron is an example of a ______ change.', options: ['Physical', 'Chemical', 'Temporary', 'Reversible'], answer: 'Chemical' },
  { id: 'g9_chem_02', grade: 9, topic: 'Chemistry', type: 'quiz', question: 'What gas is produced when an acid reacts with a metal like zinc?', options: ['Oxygen', 'Carbon Dioxide', 'Hydrogen', 'Nitrogen'], answer: 'Hydrogen' },
  { id: 'g9_chem_03', grade: 9, topic: 'Chemistry', type: 'quiz', question: 'In a chemical reaction, the substances you start with are called ______.', options: ['Products', 'Reactants', 'Catalysts', 'Solutions'], answer: 'Reactants' },
  { id: 'g9_chem_04', grade: 9, topic: 'Chemistry', type: 'quiz', question: 'Which of the following is a sign of a chemical reaction?', options: ['Change in size', 'Change in state', 'Production of a gas', 'Change in shape'], answer: 'Production of a gas' },
  { id: 'g9_chem_05', grade: 9, topic: 'Chemistry', type: 'quiz', question: 'What is the chemical formula for water?', options: ['CO2', 'O2', 'H2O', 'NaCl'], answer: 'H2O' },

  // Matching Questions - Can be adapted for various grades
  { id: 'match_bio_g4_01', grade: 4, topic: 'Biology', type: 'match', item: 'Lungs', match: 'Respiratory System' },
  { id: 'match_bio_g4_02', grade: 4, topic: 'Biology', type: 'match', item: 'Heart', match: 'Circulatory System' },
  { id: 'match_bio_g4_03', grade: 4, topic: 'Biology', type: 'match', item: 'Stomach', match: 'Digestive System' },
  { id: 'match_bio_g4_04', grade: 4, topic: 'Biology', type: 'match', item: 'Brain', match: 'Nervous System' },

  { id: 'match_phy_g5_01', grade: 5, topic: 'Physics', type: 'match', item: 'Sun', match: 'Solar Energy' },
  { id: 'match_phy_g5_02', grade: 5, topic: 'Physics', type: 'match', item: 'Moving Car', match: 'Kinetic Energy' },
  { id: 'match_phy_g5_03', grade: 5, topic: 'Physics', type: 'match', item: 'Battery', match: 'Chemical Energy' },
  { id: 'match_phy_g5_04', grade: 5, topic: 'Physics', type: 'match', item: 'Windmill', match: 'Wind Energy' },

  { id: 'match_chem_g8_01', grade: 8, topic: 'Chemistry', type: 'match', item: 'Gold', match: 'Au' },
  { id: 'match_chem_g8_02', grade: 8, topic: 'Chemistry', type: 'match', item: 'Silver', match: 'Ag' },
  { id: 'match_chem_g8_03', grade: 8, topic: 'Chemistry', type: 'match', item: 'Carbon', match: 'C' },
  { id: 'match_chem_g8_04', grade: 8, topic: 'Chemistry', type: 'match', item: 'Helium', match: 'He' },
];