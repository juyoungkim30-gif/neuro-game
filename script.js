// ===== 5 UNITS · 20 LEVELS CURRICULUM =====
const UNITS = [
  {
    id: 1,
    kicker: "UNIT 1",
    title: "Brain Foundations",
    desc: "Learn the major regions and what each one controls.",
    color: "#14b8a6",
    levels: [
      {
        id: 1,
        title: "Major Regions",
        icon: "🧠",
        offset: "center",
        bonusCoins: 25,
        questions: [
          {
            question: "Which part of the brain coordinates balance and smooth movement?",
            options: ["Frontal lobe", "Cerebellum", "Occipital lobe", "Hippocampus"],
            answer: "Cerebellum",
            explanation: "The cerebellum sits at the back base of the brain and fine-tunes balance and posture."
          },
          {
            question: "Which part connects the brain to the spinal cord and controls breathing and heart rate?",
            options: ["Parietal lobe", "Brainstem", "Amygdala", "Temporal lobe"],
            answer: "Brainstem",
            explanation: "The brainstem regulates automatic survival functions like heartbeat and breathing."
          },
          {
            question: "What is the wrinkly outer layer of the brain called?",
            options: ["Cerebral cortex", "Corpus callosum", "Thalamus", "Medulla"],
            answer: "Cerebral cortex",
            explanation: "Its folds (gyri) and grooves (sulci) pack more surface area into your skull."
          }
        ]
      },
      {
        id: 2,
        title: "The 4 Lobes",
        icon: "🎯",
        offset: "offset-right",
        bonusCoins: 25,
        questions: [
          {
            question: "Which lobe processes visual information from your eyes?",
            options: ["Temporal lobe", "Parietal lobe", "Occipital lobe", "Frontal lobe"],
            answer: "Occipital lobe",
            explanation: "Located at the back of the head, the occipital lobe contains the primary visual cortex."
          },
          {
            question: "Which lobe handles planning, decision-making, and impulse control?",
            options: ["Frontal lobe", "Occipital lobe", "Temporal lobe", "Parietal lobe"],
            answer: "Frontal lobe",
            explanation: "Especially the prefrontal cortex, which is the last area to fully mature."
          },
          {
            question: "Which lobe processes touch, temperature, and pain?",
            options: ["Parietal lobe", "Occipital lobe", "Temporal lobe", "Frontal lobe"],
            answer: "Parietal lobe",
            explanation: "It holds the somatosensory cortex, mapping sensations from across your body."
          },
          {
            question: "Which lobe is key for hearing and language comprehension?",
            options: ["Temporal lobe", "Occipital lobe", "Cerebellum", "Frontal lobe"],
            answer: "Temporal lobe",
            explanation: "Sitting near your ears, the temporal lobes process sound and speech."
          }
        ]
      },
      {
        id: 3,
        title: "The Limbic System",
        icon: "❤️",
        offset: "offset-left",
        bonusCoins: 30,
        questions: [
          {
            question: "Which almond-shaped structure acts as the brain's fear and emotion alarm?",
            options: ["Amygdala", "Hippocampus", "Thalamus", "Cerebellum"],
            answer: "Amygdala",
            explanation: "The amygdala flags emotional significance and helps trigger fight-or-flight."
          },
          {
            question: "Which seahorse-shaped structure converts short-term memories to long-term?",
            options: ["Hippocampus", "Hypothalamus", "Amygdala", "Pons"],
            answer: "Hippocampus",
            explanation: "Damage to the hippocampus makes forming new long-term memories extremely hard."
          },
          {
            question: "Which structure acts as the brain's sensory relay station (except for smell)?",
            options: ["Thalamus", "Brainstem", "Cerebellum", "Broca's area"],
            answer: "Thalamus",
            explanation: "Almost all sensory signals route through the thalamus before reaching the cortex."
          }
        ]
      },
      {
        id: 4,
        title: "Left vs. Right",
        icon: "⚖️",
        offset: "center",
        bonusCoins: 30,
        questions: [
          {
            question: "What thick bundle of fibers connects the left and right hemispheres?",
            options: ["Corpus callosum", "Brainstem", "Myelin sheath", "Thalamus"],
            answer: "Corpus callosum",
            explanation: "The corpus callosum lets both halves of the brain share information rapidly."
          },
          {
            question: "Which hemisphere typically controls the right side of your body?",
            options: ["Left hemisphere", "Right hemisphere", "Both equally", "Cerebellum only"],
            answer: "Left hemisphere",
            explanation: "Most motor and sensory pathways cross over (decussate) to the opposite side."
          },
          {
            question: "In most people, key language areas like Broca's area are found in the:",
            options: ["Left hemisphere", "Right hemisphere", "Occipital lobe", "Brainstem"],
            answer: "Left hemisphere",
            explanation: "For most people, speech production and comprehension are left-lateralized."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    kicker: "UNIT 2",
    title: "Cells & Signals",
    desc: "Zoom in on how individual neurons talk to each other.",
    color: "#6366f1",
    levels: [
      {
        id: 5,
        title: "Parts of a Neuron",
        icon: "⚡",
        offset: "center",
        bonusCoins: 30,
        questions: [
          {
            question: "Which branch-like parts receive incoming signals from other neurons?",
            options: ["Dendrites", "Axons", "Myelin", "Synapses"],
            answer: "Dendrites",
            explanation: "Dendrites act like antennas catching chemical messages from neighboring cells."
          },
          {
            question: "What long cable carries an electrical impulse away from the cell body?",
            options: ["Axon", "Dendrite", "Soma", "Receptor"],
            answer: "Axon",
            explanation: "The axon conducts the action potential down to the axon terminals."
          },
          {
            question: "What fatty layer insulates axons to speed up signal transmission?",
            options: ["Myelin sheath", "Gray matter", "Dendrite", "Synapse"],
            answer: "Myelin sheath",
            explanation: "Myelin lets signals jump between gaps (nodes of Ranvier), traveling much faster."
          }
        ]
      },
      {
        id: 6,
        title: "Action Potentials",
        icon: "📈",
        offset: "offset-left",
        bonusCoins: 35,
        questions: [
          {
            question: "When a neuron is at rest, its inside is slightly more:",
            options: ["Negative", "Positive", "Neutral", "Hollow"],
            answer: "Negative",
            explanation: "Resting potential is about -70 mV because of ion distribution across the membrane."
          },
          {
            question: "Which ion rushes INTO the neuron to trigger an action potential?",
            options: ["Sodium (Na+)", "Chloride (Cl-)", "Iron (Fe)", "Oxygen"],
            answer: "Sodium (Na+)",
            explanation: "Sodium channels open, depolarizing the membrane so the signal fires."
          },
          {
            question: "What does the 'all-or-none' principle mean?",
            options: [
              "A neuron either fires at full strength or not at all",
              "All neurons fire at the exact same second",
              "A neuron can only fire once a day",
              "Signals get weaker as they travel down the axon"
            ],
            answer: "A neuron either fires at full strength or not at all",
            explanation: "Once threshold is hit, an action potential always fires at the same amplitude."
          }
        ]
      },
      {
        id: 7,
        title: "The Synapse",
        icon: "🔗",
        offset: "offset-right",
        bonusCoins: 35,
        questions: [
          {
            question: "What is the tiny gap between two neurons called?",
            options: ["Synaptic cleft", "Axon hillock", "Node of Ranvier", "Soma"],
            answer: "Synaptic cleft",
            explanation: "Electrical signals turn into chemical signals (neurotransmitters) to cross this gap."
          },
          {
            question: "Where are neurotransmitters stored before they are released?",
            options: ["Vesicles", "Dendrites", "Myelin", "Nucleus"],
            answer: "Vesicles",
            explanation: "Tiny sacs called synaptic vesicles fuse with the membrane to release chemicals."
          },
          {
            question: "What is 'reuptake'?",
            options: [
              "The sending neuron reabsorbs leftover neurotransmitters",
              "A neuron destroys its own axon",
              "Signals traveling backward",
              "Growing a brand-new brain lobe"
            ],
            answer: "The sending neuron reabsorbs leftover neurotransmitters",
            explanation: "Reuptake clears the synapse and recycles neurotransmitters for future signals."
          }
        ]
      },
      {
        id: 8,
        title: "Glial Cells",
        icon: "🛡️",
        offset: "center",
        bonusCoins: 35,
        questions: [
          {
            question: "What is the main job of glial cells?",
            options: [
              "Support, insulate, and protect neurons",
              "Replace the skull",
              "Pump blood through the lungs",
              "Store only visual memories"
            ],
            answer: "Support, insulate, and protect neurons",
            explanation: "Glia keep the brain's environment balanced, clean, and well-insulated."
          },
          {
            question: "Which glial cells act as the brain's immune defense?",
            options: ["Microglia", "Astrocytes", "Oligodendrocytes", "Cones"],
            answer: "Microglia",
            explanation: "Microglia patrol for damage, debris, and pathogens inside the CNS."
          },
          {
            question: "Which glial cells form myelin inside the brain and spinal cord?",
            options: ["Oligodendrocytes", "Schwann cells", "Microglia", "Rods"],
            answer: "Oligodendrocytes",
            explanation: "Oligodendrocytes myelinate the CNS, while Schwann cells myelinate peripheral nerves."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    kicker: "UNIT 3",
    title: "Chemistry & Signals",
    desc: "How chemical messengers shape mood, focus, and habit.",
    color: "#f59e0b",
    levels: [
      {
        id: 9,
        title: "Dopamine",
        icon: "✨",
        offset: "center",
        bonusCoins: 35,
        questions: [
          {
            question: "Dopamine is most accurately linked to:",
            options: [
              "Motivation, reward prediction, and movement",
              "Digesting food",
              "Seeing in the dark",
              "Only feeling sleepy"
            ],
            answer: "Motivation, reward prediction, and movement",
            explanation: "Dopamine signals wanting, learning from surprises, and smooth motor initiation."
          },
          {
            question: "Loss of dopamine-producing neurons in the substantia nigra causes:",
            options: ["Parkinson's disease", "Asthma", "Concussion", "Migraine"],
            answer: "Parkinson's disease",
            explanation: "Without enough dopamine in motor circuits, movement becomes slow and shaky."
          },
          {
            question: "When you get an unexpected reward, dopamine neurons typically:",
            options: ["Spike in activity", "Shut down permanently", "Turn into glia", "Drop to zero"],
            answer: "Spike in activity",
            explanation: "This 'reward prediction error' teaches your brain what actions pay off."
          }
        ]
      },
      {
        id: 10,
        title: "Serotonin & Mood",
        icon: "🌤️",
        offset: "offset-right",
        bonusCoins: 35,
        questions: [
          {
            question: "Which functions are strongly influenced by serotonin?",
            options: [
              "Mood, sleep, and appetite",
              "Only bone growth",
              "Only balance",
              "Only muscle flexing"
            ],
            answer: "Mood, sleep, and appetite",
            explanation: "Serotonin helps regulate emotional balance, circadian rhythms, and gut motility."
          },
          {
            question: "How do SSRIs (a common antidepressant class) work?",
            options: [
              "They block serotonin reuptake so more stays in the synapse",
              "They destroy serotonin receptors",
              "They replace the hippocampus",
              "They stop all action potentials"
            ],
            answer: "They block serotonin reuptake so more stays in the synapse",
            explanation: "SSRI stands for Selective Serotonin Reuptake Inhibitor."
          },
          {
            question: "Surprisingly, where is most of the body's serotonin produced?",
            options: ["The digestive tract (gut)", "The occipital lobe", "The fingertips", "The inner ear"],
            answer: "The digestive tract (gut)",
            explanation: "Around 90% is made in the gut, though brain serotonin is produced separately."
          }
        ]
      },
      {
        id: 11,
        title: "Gas & Brakes",
        icon: "🚦",
        offset: "offset-left",
        bonusCoins: 40,
        questions: [
          {
            question: "What is the brain's main EXCITATORY ('gas pedal') neurotransmitter?",
            options: ["Glutamate", "GABA", "Melatonin", "Cortisol"],
            answer: "Glutamate",
            explanation: "Glutamate makes the next neuron more likely to fire and is crucial for learning."
          },
          {
            question: "What is the brain's main INHIBITORY ('brake pedal') neurotransmitter?",
            options: ["GABA", "Glutamate", "Dopamine", "Adrenaline"],
            answer: "GABA",
            explanation: "GABA calms neural activity so circuits don't get overexcited."
          },
          {
            question: "Which neurotransmitter directly triggers skeletal muscles to contract?",
            options: ["Acetylcholine", "Serotonin", "Melatonin", "Endorphin"],
            answer: "Acetylcholine",
            explanation: "Acetylcholine is released at neuromuscular junctions and also supports memory."
          }
        ]
      },
      {
        id: 12,
        title: "Agonists & Antagonists",
        icon: "🧪",
        offset: "center",
        bonusCoins: 40,
        questions: [
          {
            question: "In pharmacology, an 'agonist' is a chemical that:",
            options: [
              "Activates a receptor like the natural neurotransmitter",
              "Blocks a receptor completely",
              "Deletes a synapse",
              "Freezes the brainstem"
            ],
            answer: "Activates a receptor like the natural neurotransmitter",
            explanation: "Agonists mimic or boost a neurotransmitter's effect."
          },
          {
            question: "Caffeine makes you feel awake mainly by blocking:",
            options: ["Adenosine receptors", "Dopamine production", "Myelin", "Visual cortex"],
            answer: "Adenosine receptors",
            explanation: "Adenosine builds up sleepiness; caffeine acts as an antagonist to block it."
          },
          {
            question: "When someone becomes 'tolerant' to a substance, they:",
            options: [
              "Need more to get the same effect as the brain adapts",
              "Never feel any side effects",
              "Grow extra cerebral lobes",
              "Lose all reflexes"
            ],
            answer: "Need more to get the same effect as the brain adapts",
            explanation: "The brain compensates by reducing receptor sensitivity or count."
          }
        ]
      }
    ]
  },
  {
    id: 4,
    kicker: "UNIT 4",
    title: "Senses & Movement",
    desc: "How the brain builds your reality and moves your body.",
    color: "#ec4899",
    levels: [
      {
        id: 13,
        title: "Vision",
        icon: "👁️",
        offset: "center",
        bonusCoins: 40,
        questions: [
          {
            question: "Which photoreceptors in the retina let you see color in bright light?",
            options: ["Cones", "Rods", "Dendrites", "Astrocytes"],
            answer: "Cones",
            explanation: "Cones handle color and fine detail; rods handle dim, low-light vision."
          },
          {
            question: "Why do humans have a tiny 'blind spot' in each eye?",
            options: [
              "The optic nerve exits where there are no photoreceptors",
              "The cornea blocks the center",
              "The occipital lobe sleeps",
              "Too many cones overlap"
            ],
            answer: "The optic nerve exits where there are no photoreceptors",
            explanation: "Your brain seamlessly fills in the missing information so you don't notice it."
          },
          {
            question: "The 'what' pathway (recognizing objects and faces) goes to the:",
            options: ["Temporal lobe", "Cerebellum", "Brainstem", "Motor cortex"],
            answer: "Temporal lobe",
            explanation: "The ventral stream helps identify objects, while the dorsal stream tracks location."
          }
        ]
      },
      {
        id: 14,
        title: "Hearing & Balance",
        icon: "🎧",
        offset: "offset-right",
        bonusCoins: 40,
        questions: [
          {
            question: "Which snail-shaped inner-ear organ turns sound waves into neural signals?",
            options: ["Cochlea", "Retina", "Amygdala", "Thalamus"],
            answer: "Cochlea",
            explanation: "Fluid vibrations bend tiny hair cells inside the cochlea."
          },
          {
            question: "Which inner-ear system detects head rotation and helps you stay balanced?",
            options: ["Vestibular system", "Limbic system", "Olfactory bulb", "Optic chiasm"],
            answer: "Vestibular system",
            explanation: "Semicircular canals track movement and work closely with your cerebellum."
          },
          {
            question: "Sound signals travel primarily to the auditory cortex in the:",
            options: ["Temporal lobe", "Occipital lobe", "Parietal lobe", "Frontal lobe"],
            answer: "Temporal lobe",
            explanation: "Different parts of the auditory cortex respond to different frequencies."
          }
        ]
      },
      {
        id: 15,
        title: "Touch & Pain",
        icon: "✋",
        offset: "offset-left",
        bonusCoins: 40,
        questions: [
          {
            question: "What are the specialized sensors that detect potentially harmful stimuli (pain)?",
            options: ["Nociceptors", "Cones", "Rods", "Glial cells"],
            answer: "Nociceptors",
            explanation: "Nociceptors fire in response to extreme heat, pressure, or chemical irritation."
          },
          {
            question: "On the somatosensory 'homunculus' map, which areas take up the most brain space?",
            options: ["Hands and lips", "Back and calves", "Elbows and knees", "Shoulders"],
            answer: "Hands and lips",
            explanation: "Regions with dense touch receptors get much larger cortical territory."
          },
          {
            question: "Why can you pull your hand off a hot stove BEFORE feeling pain?",
            options: [
              "A spinal reflex acts before the signal reaches the brain",
              "Your hands ignore the brain completely",
              "Heat travels slower than sound",
              "Pain only exists in sleep"
            ],
            answer: "A spinal reflex acts before the signal reaches the brain",
            explanation: "The spinal cord executes an instant protective reflex arc to prevent injury."
          }
        ]
      },
      {
        id: 16,
        title: "Motor Control",
        icon: "🏃",
        offset: "center",
        bonusCoins: 45,
        questions: [
          {
            question: "Where is the primary motor cortex located?",
            options: ["Rear strip of the frontal lobe", "Occipital lobe", "Brainstem", "Temporal lobe"],
            answer: "Rear strip of the frontal lobe",
            explanation: "It sends commands down the spinal cord to trigger voluntary movement."
          },
          {
            question: "Which deep brain structures help start and smooth out learned movements?",
            options: ["Basal ganglia", "Retina", "Cochlea", "Corpus callosum"],
            answer: "Basal ganglia",
            explanation: "The basal ganglia act like a gatekeeper for movement and habits."
          },
          {
            question: "Which structure compares intended movement with actual movement to fix errors?",
            options: ["Cerebellum", "Amygdala", "Hippocampus", "Olfactory bulb"],
            answer: "Cerebellum",
            explanation: "It updates timing in real time so motions stay smooth and accurate."
          }
        ]
      }
    ]
  },
  {
    id: 5,
    kicker: "UNIT 5",
    title: "Mind, Memory & Medicine",
    desc: "Tie it all together like a true neuroscience nerd.",
    color: "#0ea5e9",
    levels: [
      {
        id: 17,
        title: "Memory Systems",
        icon: "📚",
        offset: "center",
        bonusCoins: 45,
        questions: [
          {
            question: "Remembering how to ride a bike is an example of:",
            options: ["Procedural memory", "Working memory", "Sensory memory", "Semantic memory"],
            answer: "Procedural memory",
            explanation: "Procedural (motor) memories rely heavily on the cerebellum and basal ganglia."
          },
          {
            question: "Holding a phone number in your head for 10 seconds uses:",
            options: ["Working memory", "Procedural memory", "Episodic memory", "Reflex arcs"],
            answer: "Working memory",
            explanation: "Working memory depends strongly on the prefrontal cortex."
          },
          {
            question: "What is 'long-term potentiation' (LTP)?",
            options: [
              "Persistent strengthening of synapses from repeated activity",
              "Loss of neurons during sleep",
              "Permanent brain freeze",
              "A type of migraine"
            ],
            answer: "Persistent strengthening of synapses from repeated activity",
            explanation: "Often summarized as 'neurons that fire together, wire together.'"
          }
        ]
      },
      {
        id: 18,
        title: "Sleep & Rhythms",
        icon: "🌙",
        offset: "offset-left",
        bonusCoins: 45,
        questions: [
          {
            question: "Which brain region acts as the master clock for your circadian rhythm?",
            options: ["Suprachiasmatic nucleus (SCN)", "Cerebellum", "Broca's area", "Amygdala"],
            answer: "Suprachiasmatic nucleus (SCN)",
            explanation: "Located in the hypothalamus, the SCN syncs your body clock using light cues."
          },
          {
            question: "During which sleep stage do vivid dreams most commonly occur?",
            options: ["REM sleep", "Stage 1 NREM", "Stage 3 deep sleep", "Quiet wakefulness"],
            answer: "REM sleep",
            explanation: "REM stands for Rapid Eye Movement; the brain is very active while muscles stay relaxed."
          },
          {
            question: "Why does pulling an all-nighter hurt exam scores?",
            options: [
              "Sleep consolidates memories and clears metabolic waste",
              "Neurons disappear overnight without sleep",
              "Your occipital lobe shrinks",
              "Sleep prevents oxygen from entering blood"
            ],
            answer: "Sleep consolidates memories and clears metabolic waste",
            explanation: "Your brain replays newly learned patterns during sleep to lock them in."
          }
        ]
      },
      {
        id: 19,
        title: "Neuroplasticity",
        icon: "🌱",
        offset: "offset-right",
        bonusCoins: 50,
        questions: [
          {
            question: "What is neuroplasticity?",
            options: [
              "The brain's ability to reorganize and strengthen connections",
              "A surgical implant",
              "The skull becoming flexible",
              "Neurons turning into plastic"
            ],
            answer: "The brain's ability to reorganize and strengthen connections",
            explanation: "Learning new skills, practicing, and recovering from injury rely on plasticity."
          },
          {
            question: "What is 'synaptic pruning'?",
            options: [
              "Removing weak, unused connections to make the brain more efficient",
              "Cutting out the frontal lobe",
              "Adding extra hemispheres",
              "Blocking all dopamine"
            ],
            answer: "Removing weak, unused connections to make the brain more efficient",
            explanation: "Like trimming a tree, pruning streamlines circuits during childhood and adolescence."
          },
          {
            question: "True or false: Adult brains can still change connections when learning new skills.",
            options: ["True", "False — plasticity stops at age 5", "Only in the spinal cord", "Only with surgery"],
            answer: "True",
            explanation: "Plasticity is highest in youth, but your brain stays adaptable throughout life."
          }
        ]
      },
      {
        id: 20,
        title: "Final Mastery",
        icon: "🏆",
        offset: "center",
        bonusCoins: 100,
        questions: [
          {
            question: "Damage to Broca's area mainly affects:",
            options: ["Speech production", "Color vision", "Heart rate", "Balance"],
            answer: "Speech production",
            explanation: "People with Broca's aphasia often understand speech well but struggle to speak fluently."
          },
          {
            question: "Which disease is characterized by amyloid plaques and tau tangles?",
            options: ["Alzheimer's disease", "Concussion", "Bell's palsy", "Vertigo"],
            answer: "Alzheimer's disease",
            explanation: "These protein buildups disrupt communication and gradually damage memory networks."
          },
          {
            question: "Which imaging method measures brain activity by tracking blood oxygen changes?",
            options: ["fMRI", "X-ray", "Ultrasound of the knee", "Stethoscope"],
            answer: "fMRI",
            explanation: "Functional MRI detects where active brain areas draw extra oxygenated blood."
          },
          {
            question: "A sudden burst of abnormal, synchronized electrical activity in the brain causes:",
            options: ["A seizure", "Color blindness", "A reflex arc", "Myelination"],
            answer: "A seizure",
            explanation: "When excitation and inhibition lose balance, neurons can fire excessively together."
          },
          {
            question: "Which principle explains how practice physically strengthens a brain pathway?",
            options: ["Long-term potentiation (LTP)", "All-or-none law", "Blind spot filling", "Refractory period"],
            answer: "Long-term potentiation (LTP)",
            explanation: "Repeated firing makes synapses respond more strongly in the future."
          }
        ]
      }
    ]
  }
];

const ALL_LEVELS = UNITS.flatMap((u) => u.levels);

// ===== MINI-LESSONS FOR EACH LEVEL =====
const LESSONS = {
  1: [
    { title: "Cerebellum", body: "Sits at the back base of your brain. It handles balance, posture, and smooth, coordinated movement.", tip: "Memory trick: Cerebellum = 'little brain' keeping you steady like a ballerina." },
    { title: "Brainstem", body: "Connects the brain to the spinal cord and runs automatic survival jobs like breathing and heart rate.", tip: "You don't have to think to breathe—your brainstem handles it 24/7." },
    { title: "Cerebral Cortex", body: "The wrinkly outer layer of the brain responsible for complex thinking, sensing, and movement.", tip: "All those folds pack way more brain surface area inside your skull." }
  ],
  2: [
    { title: "Frontal & Parietal Lobes", body: "Frontal (front): planning, decisions, and impulse control. Parietal (top): touch, temperature, and pain.", tip: "Think: Frontal = Future plans; Parietal = Pressure & touch." },
    { title: "Occipital & Temporal Lobes", body: "Occipital (back): vision. Temporal (sides, by your ears): hearing, voices, and language.", tip: "Eyes in the front, vision processor (occipital) in the back!" }
  ],
  3: [
    { title: "Amygdala", body: "A tiny almond-shaped alarm system that processes fear and strong emotions.", tip: "It's what makes you jump when you hear a sudden loud noise." },
    { title: "Hippocampus", body: "A seahorse-shaped structure that turns short-term experiences into long-term memories.", tip: "Fun fact: 'hippocampus' comes from the Greek word for seahorse." },
    { title: "Thalamus", body: "The brain's relay station. Almost every sense (except smell) stops here before heading to the cortex.", tip: "Think of it like a mailroom sorting incoming signals." }
  ],
  4: [
    { title: "Corpus Callosum", body: "A thick highway of nerve fibers linking the left and right hemispheres so they can talk to each other.", tip: "Without it, the two halves can't easily share what they see or learn." },
    { title: "Crossed Wiring", body: "Most pathways cross over: your left hemisphere mostly runs the right side of your body, and vice versa.", tip: "Also, for most people, key speech areas live in the left hemisphere." }
  ],
  5: [
    { title: "Dendrites & Axon", body: "Dendrites are branch-like receivers catching incoming messages. The axon is the long cable sending the signal out.", tip: "Direction of travel: Dendrites → Cell Body → Axon." },
    { title: "Myelin Sheath", body: "A fatty coating wrapped around axons that insulates them and speeds up electrical signals.", tip: "Like plastic insulation around a charging cable—signals travel way faster." }
  ],
  6: [
    { title: "Resting Potential & Sodium", body: "At rest, the inside of a neuron is slightly negative. When sodium (Na+) rushes in, it triggers an action potential.", tip: "Positive sodium flooding in flips the switch." },
    { title: "All-or-None Law", body: "A neuron doesn't fire 'halfway.' Once the threshold is hit, it always fires at full strength—or not at all.", tip: "Just like pulling a light switch: it's either ON or OFF." }
  ],
  7: [
    { title: "The Synaptic Cleft", body: "Neurons don't actually touch. Messages jump across a tiny gap called the synaptic cleft using chemicals called neurotransmitters.", tip: "Electrical inside the neuron → chemical across the gap." },
    { title: "Vesicles & Reuptake", body: "Neurotransmitters sit in tiny sacs (vesicles) until released. Afterward, reuptake recycles leftovers back into the sending neuron.", tip: "Reuptake = cleaning up the gap after sending a message." }
  ],
  8: [
    { title: "Glial Cells", body: "Support cells that nourish, protect, and insulate neurons so they can fire properly.", tip: "Neurons get the spotlight, but glia are the pit crew keeping everything running." },
    { title: "Microglia & Oligodendrocytes", body: "Microglia act as immune defenders inside the brain. Oligodendrocytes build myelin in the brain and spinal cord.", tip: "Micro = tiny clean-up crew; Oligo = myelin makers in the CNS." }
  ],
  9: [
    { title: "Dopamine", body: "Drives motivation, reward learning, and smooth movement. It spikes when something good surprises you.", tip: "It's more about 'wanting and chasing' than just pure happiness." },
    { title: "Parkinson's Disease", body: "Happens when dopamine-producing neurons in the substantia nigra are lost, making movement slow and shaky.", tip: "Dopamine helps your motor circuits kick into gear." }
  ],
  10: [
    { title: "Serotonin", body: "Helps regulate mood, sleep, and appetite. Most of your body's serotonin is actually made in the gut.", tip: "Brain serotonin and gut serotonin work separately, though both matter." },
    { title: "SSRIs", body: "Selective Serotonin Reuptake Inhibitors block reuptake, keeping more serotonin available in the synapse.", tip: "More time in the gap = stronger signal." }
  ],
  11: [
    { title: "Glutamate vs. GABA", body: "Glutamate is the brain's main gas pedal (excitatory). GABA is the main brake pedal (inhibitory).", tip: "Healthy brain function is a balance between Go (Glutamate) and Slow (GABA)." },
    { title: "Acetylcholine", body: "Triggers skeletal muscles to contract and also plays a big role in attention and memory.", tip: "Every step you take uses acetylcholine at the muscle junction." }
  ],
  12: [
    { title: "Agonists vs. Antagonists", body: "Agonists mimic or boost a neurotransmitter. Antagonists block receptors so the natural chemical can't bind.", tip: "Caffeine is an adenosine antagonist—it blocks the 'sleepy' signal." },
    { title: "Tolerance", body: "Over time, the brain adapts to repeated substances by turning down receptor sensitivity, so more is needed for the same effect.", tip: "Your brain is always trying to maintain balance (homeostasis)." }
  ],
  13: [
    { title: "Cones & Rods", body: "Cones detect color and sharp detail in bright light. Rods handle dim light and night vision.", tip: "Memory trick: C = Cones = Color." },
    { title: "The Blind Spot", body: "Where the optic nerve leaves the eye, there are no photoreceptors. Your brain fills in the gap automatically.", tip: "The 'what' pathway heads to the temporal lobe to recognize objects and faces." }
  ],
  14: [
    { title: "Cochlea", body: "A snail-shaped inner ear organ where fluid vibrations bend tiny hair cells to turn sound into electrical signals.", tip: "Those signals travel straight to the auditory cortex in the temporal lobe." },
    { title: "Vestibular System", body: "Semicircular canals in your inner ear that sense head rotation and work with the cerebellum for balance.", tip: "That's why spinning around makes you feel dizzy even after you stop." }
  ],
  15: [
    { title: "Nociceptors & Homunculus", body: "Nociceptors detect painful or harmful stimuli. Areas with tons of touch receptors—like your hands and lips—get the most brain space.", tip: "That lopsided body map is called the cortical homunculus." },
    { title: "Spinal Reflexes", body: "When you touch something burning hot, your spinal cord pulls your hand back before the pain signal even finishes reaching your brain.", tip: "Fast shortcut = less injury." }
  ],
  16: [
    { title: "Primary Motor Cortex", body: "Located on the rear strip of the frontal lobe, it sends commands down the spinal cord to move your muscles.", tip: "It sits right in front of the somatosensory (touch) strip." },
    { title: "Basal Ganglia & Cerebellum", body: "Basal ganglia help start smooth, learned movements and habits. The cerebellum checks for errors in real time.", tip: "Think: Basal ganglia = launch; Cerebellum = fine-tune." }
  ],
  17: [
    { title: "Procedural vs. Working Memory", body: "Procedural memory stores motor skills like riding a bike. Working memory holds info briefly in your prefrontal cortex.", tip: "Working memory = your brain's temporary scratchpad." },
    { title: "Long-Term Potentiation (LTP)", body: "Repeatedly firing a circuit physically strengthens the synapses involved, making future signals stronger.", tip: "Neurons that fire together, wire together." }
  ],
  18: [
    { title: "SCN & Circadian Rhythm", body: "The suprachiasmatic nucleus (SCN) in the hypothalamus uses light cues to act as your body's master clock.", tip: "Morning sunlight helps lock in when you feel awake and sleepy." },
    { title: "REM Sleep", body: "Rapid Eye Movement sleep is when vivid dreams happen and the brain is super active while muscles relax.", tip: "Sleep consolidates memories and clears out metabolic waste." }
  ],
  19: [
    { title: "Neuroplasticity", body: "Your brain's ability to reorganize and strengthen pathways in response to learning, practice, or recovery.", tip: "Plasticity is highest when you're young, but it never fully stops." },
    { title: "Synaptic Pruning", body: "Your brain trims away weak, unused connections to make the remaining circuits faster and more efficient.", tip: "Like pruning a plant so the strongest branches grow better." }
  ],
  20: [
    { title: "Broca's Area & Alzheimer's", body: "Broca's area drives speech production. Alzheimer's disease involves amyloid plaques and tau tangles that disrupt memory networks.", tip: "Aphasia affects language even when someone's thinking is still clear." },
    { title: "fMRI & Seizures", body: "fMRI tracks brain activity through blood oxygen changes. Seizures happen when abnormal, synchronized firing overwhelms excitation/inhibition balance.", tip: "Final boss tip: remember LTP explains how practice strengthens pathways!" }
  ]
};

// ===== AVATAR PALETTES & SHOP ITEMS =====
const SKIN_TONES = {
  "skin-fair": "#fde2d2",
  "skin-light": "#f7cba8",
  "skin-tan": "#e0a97d",
  "skin-medium": "#b97a4f",
  "skin-deep": "#7b4a2d"
};

const HAIR_COLORS = {
  "hc-black": "#1f2328",
  "hc-brown": "#5c3b28",
  "hc-blonde": "#e6b85c",
  "hc-auburn": "#9e472a",
  "hc-teal": "#0d9488",
  "hc-lavender": "#8b5cf6"
};

const EYE_COLORS = {
  "ec-espresso": "#2b2926",
  "ec-brown": "#6b4226",
  "ec-blue": "#2563eb",
  "ec-green": "#15803d",
  "ec-hazel": "#9a6b25",
  "ec-violet": "#7c3aed"
};

const BG_COLORS = {
  "bg-sky": "#e0f2fe",
  "bg-mint": "#dcfce7",
  "bg-peach":
