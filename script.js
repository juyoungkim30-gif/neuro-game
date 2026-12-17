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
  "bg-peach": "#ffedd5",
  "bg-lavender": "#ede9fe",
  "bg-night": "#1e293b"
};

const SHOP_ITEMS = [
  // Skin tones (free)
  { id: "skin-fair", name: "Fair", slot: "skin", price: 0, swatch: SKIN_TONES["skin-fair"] },
  { id: "skin-light", name: "Warm Light", slot: "skin", price: 0, swatch: SKIN_TONES["skin-light"] },
  { id: "skin-tan", name: "Golden Tan", slot: "skin", price: 0, swatch: SKIN_TONES["skin-tan"] },
  { id: "skin-medium", name: "Medium", slot: "skin", price: 0, swatch: SKIN_TONES["skin-medium"] },
  { id: "skin-deep", name: "Deep", slot: "skin", price: 0, swatch: SKIN_TONES["skin-deep"] },

  // Hairstyles
  { id: "hair-short", name: "Short Crop", slot: "hair", price: 0, emoji: "💇" },
  { id: "hair-curly", name: "Curly Puff", slot: "hair", price: 0, emoji: "🧑‍🦱" },
  { id: "hair-bob", name: "Wavy Bob", slot: "hair", price: 25, emoji: "👩" },
  { id: "hair-ponytail", name: "Ponytail", slot: "hair", price: 30, emoji: "👱‍♀️" },
  { id: "hair-bun", name: "Top Bun", slot: "hair", price: 35, emoji: "🩰" },
  { id: "hair-spiky", name: "Spiky", slot: "hair", price: 30, emoji: "⚡" },

  // Hair colors
  { id: "hc-black", name: "Black", slot: "hairColor", price: 0, swatch: HAIR_COLORS["hc-black"] },
  { id: "hc-brown", name: "Brown", slot: "hairColor", price: 0, swatch: HAIR_COLORS["hc-brown"] },
  { id: "hc-blonde", name: "Blonde", slot: "hairColor", price: 0, swatch: HAIR_COLORS["hc-blonde"] },
  { id: "hc-auburn", name: "Auburn", slot: "hairColor", price: 20, swatch: HAIR_COLORS["hc-auburn"] },
  { id: "hc-teal", name: "Teal Dye", slot: "hairColor", price: 45, swatch: HAIR_COLORS["hc-teal"] },
  { id: "hc-lavender", name: "Lavender Dye", slot: "hairColor", price: 45, swatch: HAIR_COLORS["hc-lavender"] },

  // Eye colors
  { id: "ec-espresso", name: "Espresso", slot: "eyeColor", price: 0, swatch: EYE_COLORS["ec-espresso"] },
  { id: "ec-brown", name: "Warm Brown", slot: "eyeColor", price: 0, swatch: EYE_COLORS["ec-brown"] },
  { id: "ec-blue", name: "Ocean Blue", slot: "eyeColor", price: 0, swatch: EYE_COLORS["ec-blue"] },
  { id: "ec-green", name: "Forest Green", slot: "eyeColor", price: 0, swatch: EYE_COLORS["ec-green"] },
  { id: "ec-hazel", name: "Hazel", slot: "eyeColor", price: 15, swatch: EYE_COLORS["ec-hazel"] },
  { id: "ec-violet", name: "Amethyst", slot: "eyeColor", price: 35, swatch: EYE_COLORS["ec-violet"] },

  // Expressions
  { id: "exp-happy", name: "Happy", slot: "expression", price: 0, emoji: "😊" },
  { id: "exp-wink", name: "Wink", slot: "expression", price: 15, emoji: "😉" },
  { id: "exp-excited", name: "Excited", slot: "expression", price: 25, emoji: "😄" },
  { id: "exp-focused", name: "Focused", slot: "expression", price: 20, emoji: "🧐" },
  { id: "exp-chill", name: "Chill", slot: "expression", price: 20, emoji: "😌" },

  // Earrings
  { id: "ear-hoops", name: "Gold Hoops", slot: "earrings", price: 25, emoji: "⭕" },
  { id: "ear-pearls", name: "Pearl Studs", slot: "earrings", price: 30, emoji: "⚪" },
  { id: "ear-silver", name: "Silver Dangles", slot: "earrings", price: 40, emoji: "✨" },
  { id: "ear-stars", name: "Star Studs", slot: "earrings", price: 45, emoji: "⭐" },

  // Eyewear
  { id: "eyes-glasses", name: "Lab Glasses", slot: "eyes", price: 35, emoji: "👓" },
  { id: "eyes-shades", name: "Cool Shades", slot: "eyes", price: 65, emoji: "🕶️" },

  // Hats
  { id: "hat-beanie", name: "Brain Beanie", slot: "hat", price: 40, emoji: "🧶" },
  { id: "hat-grad", name: "Scholar Cap", slot: "hat", price: 90, emoji: "🎓" },
  { id: "hat-crown", name: "Gold Crown", slot: "hat", price: 150, emoji: "👑" },

  // Outfits
  { id: "outfit-labcoat", name: "Lab Coat", slot: "outfit", price: 60, emoji: "🥼" },
  { id: "outfit-hoodie", name: "Teal Hoodie", slot: "outfit", price: 80, emoji: "🧥" },
  { id: "outfit-scarf", name: "Cozy Scarf", slot: "outfit", price: 45, emoji: "🧣" },

  // Pets
  { id: "pet-brain", name: "Brain Buddy", slot: "pet", price: 70, emoji: "🧠" },
  { id: "pet-mouse", name: "Lab Mouse", slot: "pet", price: 55, emoji: "🐭" },
  { id: "pet-owl", name: "Study Owl", slot: "pet", price: 95, emoji: "🦉" },
  { id: "pet-axolotl", name: "Pink Axolotl", slot: "pet", price: 120, emoji: "🩷" },

  // Backdrops
  { id: "bg-sky", name: "Sky", slot: "bg", price: 0, swatch: BG_COLORS["bg-sky"] },
  { id: "bg-mint", name: "Mint", slot: "bg", price: 20, swatch: BG_COLORS["bg-mint"] },
  { id: "bg-peach", name: "Peach", slot: "bg", price: 20, swatch: BG_COLORS["bg-peach"] },
  { id: "bg-lavender", name: "Lavender", slot: "bg", price: 25, swatch: BG_COLORS["bg-lavender"] },
  { id: "bg-night", name: "Midnight", slot: "bg", price: 35, swatch: BG_COLORS["bg-night"] }
];

const REQUIRED_SLOTS = new Set(["skin", "hair", "hairColor", "eyeColor", "expression", "bg"]);

// ===== SAVE STATE (localStorage) =====
const STORAGE_KEY = "neuroquest_save_v2";

function getDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayKey() { return getDateKey(new Date()); }

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getDateKey(d);
}

function loadState() {
  const fallback = {
    coins: 0,
    streak: 0,
    lastPlayDate: null,
    completedLevels: [],
    ownedItems: [],
    userName: "",
    equipped: {
      skin: "skin-light",
      hair: "hair-short",
      hairColor: "hc-brown",
      eyeColor: "ec-espresso",
      expression: "exp-happy",
      earrings: null,
      eyes: null,
      hat: null,
      outfit: null,
      pet: null,
      bg: "bg-sky"
    }
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      equipped: { ...fallback.equipped, ...(parsed.equipped || {}) }
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function refreshStreakIfExpired() {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  if (state.lastPlayDate && state.lastPlayDate !== today && state.lastPlayDate !== yesterday) {
    state.streak = 0;
    saveState();
  }
}

let state = loadState();
refreshStreakIfExpired();

// ===== DOM ELEMENTS =====
const streakCountEl = document.getElementById("streak-count");
const coinCountEl = document.getElementById("coin-count");
const mapScreen = document.getElementById("map-screen");
const shopScreen = document.getElementById("shop-screen");
const lessonScreen = document.getElementById("lesson-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const certScreen = document.getElementById("cert-screen");
const bottomNav = document.getElementById("bottom-nav");
const levelPathEl = document.getElementById("level-path");
const miniAvatarEl = document.getElementById("mini-avatar");
const shopAvatarEl = document.getElementById("shop-avatar");
const shopGridEl = document.getElementById("shop-grid");

const lessonProgressBar = document.getElementById("lesson-progress-bar");
const lessonLevelLabel = document.getElementById("lesson-level-label");
const lessonStepPill = document.getElementById("lesson-step-pill");
const lessonTitle = document.getElementById("lesson-title");
const lessonBody = document.getElementById("lesson-body");
const lessonTip = document.getElementById("lesson-tip");
const lessonNextBtn = document.getElementById("lesson-next-btn");
const skipLessonBtn = document.getElementById("skip-lesson-btn");
const quitLessonBtn = document.getElementById("quit-lesson-btn");

const quizLevelLabel = document.getElementById("quiz-level-label");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const quitQuizBtn = document.getElementById("quit-quiz-btn");

const resultTitle = document.getElementById("result-title");
const resultSummary = document.getElementById("result-summary");
const rewardCoins = document.getElementById("reward-coins");
const rewardStreak = document.getElementById("reward-streak");
const streakNote = document.getElementById("streak-note");
const backToMapBtn = document.getElementById("back-to-map-btn");

const certBackBtn = document.getElementById("cert-back-btn");
const certNameInput = document.getElementById("cert-name-input");
const certDisplayName = document.getElementById("cert-display-name");
const certDateEl = document.getElementById("cert-date");
const certPrintBtn = document.getElementById("cert-print-btn");

let activeLevel = null;
let activeLessonCards = [];
let lessonIndex = 0;
let currentIndex = 0;
let correctCount = 0;
let sessionCoins = 0;
let activeShopFilter = "all";
let savedMapScrollY = 0;
let lastScreen = "map";

// ===== AVATAR SVG BUILDER (zero bald spots!) =====
function renderAvatarSVG() {
  const {
    skin,
    hair,
    hairColor,
    eyeColor,
    expression,
    earrings,
    eyes,
    hat,
    outfit,
    pet,
    bg
  } = state.equipped;

  const skinFill = SKIN_TONES[skin] || SKIN_TONES["skin-light"];
  const hairFill = HAIR_COLORS[hairColor] || HAIR_COLORS["hc-brown"];
  const irisFill = EYE_COLORS[eyeColor] || EYE_COLORS["ec-espresso"];
  const bgFill = BG_COLORS[bg] || BG_COLORS["bg-sky"];

  let backHairSVG = "";
  if (hair === "hair-bob") {
    backHairSVG = `
      <ellipse cx="60" cy="52" rx="34" ry="30" fill="${hairFill}"/>
      <path d="M26 52 C22 76, 28 94, 42 94 L78 94 C92 94, 98 76, 94 52 Z" fill="${hairFill}"/>
    `;
  } else if (hair === "hair-ponytail") {
    backHairSVG = `
      <ellipse cx="92" cy="50" rx="11" ry="20" transform="rotate(16 92 50)" fill="${hairFill}"/>
      <circle cx="86" cy="36" r="5.5" fill="#f472b6"/>
    `;
  } else if (hair === "hair-bun") {
    backHairSVG = `
      <circle cx="60" cy="20" r="14" fill="${hairFill}"/>
      <ellipse cx="60" cy="29" rx="10" ry="4" fill="#14b8a6"/>
    `;
  } else if (hair === "hair-curly") {
    backHairSVG = `
      <circle cx="30" cy="50" r="13" fill="${hairFill}"/>
      <circle cx="90" cy="50" r="13" fill="${hairFill}"/>
      <circle cx="36" cy="33" r="14" fill="${hairFill}"/>
      <circle cx="84" cy="33" r="14" fill="${hairFill}"/>
      <circle cx="60" cy="25" r="17" fill="${hairFill}"/>
      <circle cx="48" cy="26" r="13" fill="${hairFill}"/>
      <circle cx="72" cy="26" r="13" fill="${hairFill}"/>
    `;
  }

  let frontHairSVG = "";
  if (hair === "hair-short" || hair === "hair-ponytail" || hair === "hair-bun") {
    frontHairSVG = `
      <path d="M29 56 C27 16, 93 16, 91 56 C84 42, 72 39, 60 42 C48 39, 36 42, 29 56 Z" fill="${hairFill}"/>
    `;
  } else if (hair === "hair-bob") {
    frontHairSVG = `
      <path d="M26 58 C24 14, 96 14, 94 58 C86 42, 73 39, 60 42 C47 39, 34 42, 26 58 Z" fill="${hairFill}"/>
      <path d="M27 50 C22 65, 29 77, 28 87 C36 84, 39 74, 36 62 Z" fill="${hairFill}"/>
      <path d="M93 50 C98 65, 91 77, 92 87 C84 84, 81 74, 84 62 Z" fill="${hairFill}"/>
    `;
  } else if (hair === "hair-curly") {
    frontHairSVG = `
      <circle cx="34" cy="43" r="10" fill="${hairFill}"/>
      <circle cx="46" cy="34" r="11" fill="${hairFill}"/>
      <circle cx="60" cy="32" r="12" fill="${hairFill}"/>
      <circle cx="74" cy="34" r="11" fill="${hairFill}"/>
      <circle cx="86" cy="43" r="10" fill="${hairFill}"/>
    `;
  } else if (hair === "hair-spiky") {
    frontHairSVG = `
      <path d="M29 56 L30 34 L39 24 L46 34 L56 14 L65 32 L76 17 L83 32 L91 28 L91 56 C84 42, 72 39, 60 42 C48 39, 36 42, 29 56 Z" fill="${hairFill}"/>
    `;
  }

  let outfitSVG = `<path d="M28 112 C28 90, 42 84, 60 84 C78 84, 92 90, 92 112 L92 120 L28 120 Z" fill="#94a3b8"/>`;
  if (outfit === "outfit-labcoat") {
    outfitSVG = `
      <path d="M28 112 C28 90, 42 84, 60 84 C78 84, 92 90, 92 112 L92 120 L28 120 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="55" y="84" width="10" height="36" fill="#0d9488"/>
      <path d="M44 85 L55 104 L48 110 L38 90 Z" fill="#f1f5f9"/>
      <path d="M76 85 L65 104 L72 110 L82 90 Z" fill="#f1f5f9"/>
    `;
  } else if (outfit === "outfit-hoodie") {
    outfitSVG = `
      <path d="M26 114 C26 90, 42 84, 60 84 C78 84, 94 90, 94 114 L94 120 L26 120 Z" fill="#14b8a6"/>
      <path d="M48 84 Q60 98 72 84" fill="none" stroke="#0f766e" stroke-width="3"/>
      <line x1="53" y1="92" x2="53" y2="108" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="92" x2="67" y2="108" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    `;
  } else if (outfit === "outfit-scarf") {
    outfitSVG = `
      <path d="M28 112 C28 90, 42 84, 60 84 C78 84, 92 90, 92 112 L92 120 L28 120 Z" fill="#64748b"/>
      <rect x="34" y="81" width="52" height="14" rx="7" fill="#f97316"/>
      <rect x="66" y="88" width="12" height="24" rx="5" fill="#ea580c"/>
    `;
  }

  let earringsSVG = "";
  if (earrings === "ear-hoops") {
    earringsSVG = `
      <circle cx="29" cy="67" r="4.2" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
      <circle cx="91" cy="67" r="4.2" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
    `;
  } else if (earrings === "ear-pearls") {
    earringsSVG = `
      <circle cx="30" cy="65" r="2.8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="90" cy="65" r="2.8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    `;
  } else if (earrings === "ear-silver") {
    earringsSVG = `
      <line x1="30" y1="64" x2="30" y2="73" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="30" cy="74" r="2.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
      <line x1="90" y1="64" x2="90" y2="73" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="90" cy="74" r="2.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
    `;
  } else if (earrings === "ear-stars") {
    earringsSVG = `
      <polygon points="30,63 31.2,66 34.4,66 31.8,68 32.8,71 30,69.2 27.2,71 28.2,68 25.6,66 28.8,66" fill="#facc15" stroke="#d97706" stroke-width="0.6"/>
      <polygon points="90,63 91.2,66 94.4,66 91.8,68 92.8,71 90,69.2 87.2,71 88.2,68 85.6,66 88.8,66" fill="#facc15" stroke="#d97706" stroke-width="0.6"/>
    `;
  }

  let eyesSVG = "";
  let browsSVG = "";
  let mouthSVG = `<path d="M51 72 Q60 79 69 72" fill="none" stroke="#2b2926" stroke-width="2.8" stroke-linecap="round"/>`;

  if (expression === "exp-wink") {
    eyesSVG = `
      <circle cx="48" cy="59" r="4.6" fill="${irisFill}"/>
      <circle cx="49.5" cy="57.4" r="1.5" fill="#ffffff"/>
      <path d="M67 59 Q72 54 77 59" fill="none" stroke="#2b2926" stroke-width="3" stroke-linecap="round"/>
    `;
    browsSVG = `
      <path d="M42 50 Q48 47 54 50" fill="none" stroke="${hairFill}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M66 51 Q72 49 78 51" fill="none" stroke="${hairFill}" stroke-width="2.4" stroke-linecap="round"/>
    `;
    mouthSVG = `<path d="M51 72 Q61 79 70 71" fill="none" stroke="#2b2926" stroke-width="2.8" stroke-linecap="round"/>`;
  } else if (expression === "exp-excited") {
    eyesSVG = `
      <circle cx="48" cy="58" r="5" fill="${irisFill}"/>
      <circle cx="72" cy="58" r="5" fill="${irisFill}"/>
      <circle cx="49.7" cy="56.2" r="1.7" fill="#ffffff"/>
      <circle cx="73.7" cy="56.2" r="1.7" fill="#ffffff"/>
    `;
    browsSVG = `
      <path d="M41 48 Q48 44 54 48" fill="none" stroke="${hairFill}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M66 48 Q72 44 79 48" fill="none" stroke="${hairFill}" stroke-width="2.4" stroke-linecap="round"/>
    `;
    mouthSVG = `
      <path d="M50 70 Q60 83 70 70 Z" fill="#ef4444" stroke="#2b2926" stroke-width="2" stroke-linejoin="round"/>
    `;
  } else if (expression === "exp-focused") {
    eyesSVG = `
      <circle cx="48" cy="59" r="4.3" fill="${irisFill}"/>
      <circle cx="72" cy="59" r="4.3" fill="${irisFill}"/>
      <circle cx="49.4" cy="57.6" r="1.3" fill="#ffffff"/>
      <circle cx="73.4" cy="57.6" r="1.3" fill="#ffffff"/>
    `;
    browsSVG = `
      <line x1="42" y1="49" x2="54" y2="52" stroke="${hairFill}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="66" y1="52" x2="78" y2="49" stroke="${hairFill}" stroke-width="2.6" stroke-linecap="round"/>
    `;
    mouthSVG = `<path d="M52 74 Q60 72 68 74" fill="none" stroke="#2b2926" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (expression === "exp-chill") {
    eyesSVG = `
      <path d="M43 59 Q48 63 53 59" fill="none" stroke="${irisFill}" stroke-width="3" stroke-linecap="round"/>
      <path d="M67 59 Q72 63 77 59" fill="none" stroke="${irisFill}" stroke-width="3" stroke-linecap="round"/>
    `;
    browsSVG = `
      <path d="M42 51 Q48 50 54 51" fill="none" stroke="${hairFill}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M66 51 Q72 50 78 51" fill="none" stroke="${hairFill}" stroke-width="2.2" stroke-linecap="round"/>
    `;
    mouthSVG = `<path d="M52 72 Q60 77 68 72" fill="none" stroke="#2b2926" stroke-width="2.6" stroke-linecap="round"/>`;
  } else {
    eyesSVG = `
      <circle cx="48" cy="59" r="4.6" fill="${irisFill}"/>
      <circle cx="72" cy="59" r="4.6" fill="${irisFill}"/>
      <circle cx="49.5" cy="57.4" r="1.5" fill="#ffffff"/>
      <circle cx="73.5" cy="57.4" r="1.5" fill="#ffffff"/>
    `;
    browsSVG = `
      <path d="M42 50 Q48 48 54 50" fill="none" stroke="${hairFill}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M66 50 Q72 48 78 50" fill="none" stroke="${hairFill}" stroke-width="2.2" stroke-linecap="round"/>
    `;
  }

  let eyewearSVG = "";
  if (eyes === "eyes-glasses") {
    eyewearSVG = `
      <circle cx="48" cy="59" r="10" fill="none" stroke="#2b2926" stroke-width="3"/>
      <circle cx="72" cy="59" r="10" fill="none" stroke="#2b2926" stroke-width="3"/>
      <line x1="58" y1="59" x2="62" y2="59" stroke="#2b2926" stroke-width="3"/>
    `;
  } else if (eyes === "eyes-shades") {
    eyewearSVG = `
      <rect x="36" y="51" width="21" height="15" rx="5" fill="#1e293b"/>
      <rect x="63" y="51" width="21" height="15" rx="5" fill="#1e293b"/>
      <line x1="57" y1="56" x2="63" y2="56" stroke="#1e293b" stroke-width="3"/>
      <line x1="40" y1="55" x2="45" y2="55" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      <line x1="67" y1="55" x2="72" y2="55" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    `;
  }

  let hatSVG = "";
  if (hat === "hat-beanie") {
    hatSVG = `
      <path d="M29 44 C29 14, 91 14, 91 44 Z" fill="#f472b6"/>
      <rect x="26" y="38" width="68" height="11" rx="5.5" fill="#ec4899"/>
      <circle cx="60" cy="16" r="7" fill="#ec4899"/>
    `;
  } else if (hat === "hat-grad") {
    hatSVG = `
      <polygon points="60,10 96,25 60,38 24,25" fill="#1e293b"/>
      <rect x="42" y="31" width="36" height="10" rx="3" fill="#0f172a"/>
      <line x1="88" y1="28" x2="88" y2="48" stroke="#f59e0b" stroke-width="3"/>
      <circle cx="88" cy="49" r="4" fill="#f59e0b"/>
    `;
  } else if (hat === "hat-crown") {
    hatSVG = `
      <polygon points="34,39 38,16 50,28 60,10 70,28 82,16 86,39" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
      <circle cx="60" cy="30" r="3.5" fill="#ef4444"/>
    `;
  }

  let petSVG = "";
  if (pet === "pet-brain") {
    petSVG = `
      <g transform="translate(86, 79)">
        <circle cx="14" cy="14" r="13" fill="#f9a8d4" stroke="#db2777" stroke-width="2"/>
        <path d="M6 12 Q10 8 14 12 Q18 8 22 12" fill="none" stroke="#db2777" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="10" cy="16" r="1.8" fill="#2b2926"/>
        <circle cx="18" cy="16" r="1.8" fill="#2b2926"/>
        <path d="M11 20 Q14 23 17 20" fill="none" stroke="#2b2926" stroke-width="1.6" stroke-linecap="round"/>
      </g>
    `;
  } else if (pet === "pet-mouse") {
    petSVG = `
      <g transform="translate(86, 79)">
        <circle cx="7" cy="7" r="5.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="21" cy="7" r="5.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="7" cy="7" r="2.8" fill="#fda4af"/>
        <circle cx="21" cy="7" r="2.8" fill="#fda4af"/>
        <circle cx="14" cy="16" r="10.5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
        <circle cx="10.5" cy="14.5" r="1.7" fill="#2b2926"/>
        <circle cx="17.5" cy="14.5" r="1.7" fill="#2b2926"/>
        <circle cx="14" cy="18.5" r="2" fill="#f43f5e"/>
      </g>
    `;
  } else if (pet === "pet-owl") {
    petSVG = `
      <g transform="translate(86, 77)">
        <ellipse cx="14" cy="17" rx="11.5" ry="12" fill="#92400e" stroke="#451a03" stroke-width="1.6"/>
        <ellipse cx="14" cy="20" rx="7" ry="6.5" fill="#fef3c7"/>
        <circle cx="10" cy="13" r="4" fill="#ffffff"/>
        <circle cx="18" cy="13" r="4" fill="#ffffff"/>
        <circle cx="10" cy="13" r="2" fill="#2b2926"/>
        <circle cx="18" cy="13" r="2" fill="#2b2926"/>
        <polygon points="14,15 11.5,19 16.5,19" fill="#f59e0b"/>
      </g>
    `;
  } else if (pet === "pet-axolotl") {
    petSVG = `
      <g transform="translate(84, 79)">
        <path d="M5 12 L0 9 M4 15 L-1 15 M5 18 L0 21" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M25 12 L30 9 M26 15 L31 15 M25 18 L30 21" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="15" cy="15" rx="11.5" ry="9.5" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.6"/>
        <circle cx="11" cy="13.5" r="1.7" fill="#2b2926"/>
        <circle cx="19" cy="13.5" r="1.7" fill="#2b2926"/>
        <path d="M12 18 Q15 20.5 18 18" fill="none" stroke="#2b2926" stroke-width="1.5" stroke-linecap="round"/>
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="60" fill="${bgFill}"/>
      ${backHairSVG}
      ${outfitSVG}
      <circle cx="32" cy="60" r="6" fill="${skinFill}"/>
      <circle cx="88" cy="60" r="6" fill="${skinFill}"/>
      ${earringsSVG}
      <circle cx="60" cy="58" r="28" fill="${skinFill}"/>
      <circle cx="41" cy="66" r="4.5" fill="#f97316" opacity="0.22"/>
      <circle cx="79" cy="66" r="4.5" fill="#f97316" opacity="0.22"/>
      ${eyesSVG}
      ${browsSVG}
      ${mouthSVG}
      ${eyewearSVG}
      ${frontHairSVG}
      ${hatSVG}
      ${petSVG}
    </svg>
  `;
}

// ===== UI UPDATES =====
function updateHeader() {
  streakCountEl.textContent = state.streak;
  coinCountEl.textContent = state.coins;
  const svg = renderAvatarSVG();
  miniAvatarEl.innerHTML = svg;
  shopAvatarEl.innerHTML = svg;
}

function showScreen(name) {
  if (lastScreen === "map" && name !== "map") {
    savedMapScrollY = window.scrollY;
  }

  mapScreen.classList.add("hidden");
  shopScreen.classList.add("hidden");
  lessonScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  certScreen.classList.add("hidden");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.screen === name);
  });

  if (name === "map") {
    mapScreen.classList.remove("hidden");
    bottomNav.classList.remove("hidden");
    renderLevelPath();
  } else if (name === "shop") {
    shopScreen.classList.remove("hidden");
    bottomNav.classList.remove("hidden");
    renderShop();
  } else if (name === "lesson") {
    lessonScreen.classList.remove("hidden");
    bottomNav.classList.add("hidden");
  } else if (name === "quiz") {
    quizScreen.classList.remove("hidden");
    bottomNav.classList.add("hidden");
  } else if (name === "result") {
    resultScreen.classList.remove("hidden");
    bottomNav.classList.add("hidden");
  } else if (name === "cert") {
    certScreen.classList.remove("hidden");
    bottomNav.classList.add("hidden");
  }

  updateHeader();
  lastScreen = name;

  if (name === "map") {
    requestAnimationFrame(() => window.scrollTo({ top: savedMapScrollY, behavior: "instant" }));
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function renderLevelPath() {
  levelPathEl.innerHTML = "";

  UNITS.forEach((unit) => {
    const doneInUnit = unit.levels.filter((l) => state.completedLevels.includes(l.id)).length;

    const section = document.createElement("div");
    section.className = "unit-section";

    const card = document.createElement("div");
    card.className = "unit-card";
    card.style.background = unit.color;
    card.innerHTML = `
      <p class="unit-kicker">${unit.kicker}</p>
      <h2 class="unit-title">${unit.title}</h2>
      <p class="unit-desc">${unit.desc}</p>
      <span class="unit-progress-pill">${doneInUnit} / ${unit.levels.length} completed</span>
    `;

    const nodes = document.createElement("div");
    nodes.className = "unit-nodes";

    unit.levels.forEach((level) => {
      const globalIndex = ALL_LEVELS.findIndex((l) => l.id === level.id);
      const isCompleted = state.completedLevels.includes(level.id);
      const isUnlocked = globalIndex === 0 || state.completedLevels.includes(ALL_LEVELS[globalIndex - 1].id);

      const wrap = document.createElement("div");
      wrap.className = `level-node-wrap ${level.offset}`;

      const btn = document.createElement("button");
      btn.className = `level-btn ${isCompleted ? "completed" : isUnlocked ? "unlocked" : "locked"}`;
      if (isUnlocked && !isCompleted) {
        btn.style.background = unit.color;
      }
      btn.disabled = !isUnlocked;
      btn.textContent = isUnlocked ? level.icon : "🔒";
      btn.addEventListener("click", () => startLevel(level));

      const label = document.createElement("p");
      label.className = "level-label";
      label.textContent = `Level ${level.id}: ${level.title}`;

      const sub = document.createElement("p");
      sub.className = "level-sub";
      sub.textContent = isCompleted
        ? "Completed ★"
        : isUnlocked
          ? `${level.questions.length} Qs · +${level.bonusCoins} bonus`
          : "Locked";

      wrap.appendChild(btn);
      wrap.appendChild(label);
      wrap.appendChild(sub);
      nodes.appendChild(wrap);
    });

    section.appendChild(card);
    section.appendChild(nodes);
    levelPathEl.appendChild(section);
  });

  if (state.completedLevels.length >= ALL_LEVELS.length) {
    const banner = document.createElement("div");
    banner.className = "cert-banner";
    banner.innerHTML = `
      <p style="font-weight:900;font-size:1.15rem;">🏆 You mastered all 20 levels!</p>
      <p style="font-weight:700;font-size:0.88rem;opacity:0.95;">Claim your personalized Myelin completion certificate.</p>
      <button class="cert-banner-btn" id="open-cert-btn">View Certificate</button>
    `;
    levelPathEl.appendChild(banner);
    document.getElementById("open-cert-btn").addEventListener("click", openCertificate);
  }
}

function renderShop() {
  shopGridEl.innerHTML = "";
  const items = activeShopFilter === "all"
    ? SHOP_ITEMS
    : SHOP_ITEMS.filter((item) => item.slot === activeShopFilter);

  const slotLabels = {
    skin: "Skin Tone",
    hair: "Hairstyle",
    hairColor: "Hair Color",
    eyeColor: "Eye Color",
    expression: "Expression",
    earrings: "Earrings",
    eyes: "Eyewear",
    hat: "Hat",
    outfit: "Outfit",
    pet: "Pet Buddy",
    bg: "Backdrop"
  };

  items.forEach((item) => {
    const owned = item.price === 0 || state.ownedItems.includes(item.id);
    const isEquipped = state.equipped[item.slot] === item.id;

    const card = document.createElement("div");
    card.className = `shop-card ${isEquipped ? "equipped" : ""}`;

    const visual = item.swatch
      ? `<div class="swatch-dot" style="background:${item.swatch};"></div>`
      : `<div class="item-emoji">${item.emoji}</div>`;

    card.innerHTML = `
      ${visual}
      <div class="item-name">${item.name}</div>
      <div class="item-slot">${slotLabels[item.slot] || item.slot}</div>
    `;

    const btn = document.createElement("button");
    if (isEquipped) {
      btn.className = "shop-action-btn equipped";
      btn.textContent = "Equipped ✓";
      if (!REQUIRED_SLOTS.has(item.slot)) {
        btn.addEventListener("click", () => {
          state.equipped[item.slot] = null;
          saveState();
          updateHeader();
          renderShop();
        });
      }
    } else if (owned) {
      btn.className = "shop-action-btn equip";
      btn.textContent = item.price === 0 ? "Select" : "Wear";
      btn.addEventListener("click", () => {
        state.equipped[item.slot] = item.id;
        saveState();
        updateHeader();
        renderShop();
      });
    } else {
      btn.className = "shop-action-btn buy";
      btn.innerHTML = `<span class="coin-icon"></span>${item.price}`;
      btn.disabled = state.coins < item.price;
      btn.addEventListener("click", () => {
        if (state.coins >= item.price) {
          state.coins -= item.price;
          state.ownedItems.push(item.id);
          state.equipped[item.slot] = item.id;
          saveState();
          updateHeader();
          renderShop();
        }
      });
    }

    card.appendChild(btn);
    shopGridEl.appendChild(card);
  });
}

// ===== LESSON, QUIZ & CERTIFICATE LOGIC =====
function startLevel(level) {
  activeLevel = level;
  activeLessonCards = LESSONS[level.id] || [];

  if (activeLessonCards.length === 0) {
    beginQuizNow();
    return;
  }

  lessonIndex = 0;
  lessonLevelLabel.textContent = `Learn · Level ${level.id}: ${level.title}`;
  showScreen("lesson");
  showLessonCard();
}

function showLessonCard() {
  const card = activeLessonCards[lessonIndex];
  const total = activeLessonCards.length;
  lessonStepPill.textContent = `Card ${lessonIndex + 1} of ${total}`;
  lessonTitle.textContent = card.title;
  lessonBody.textContent = card.body;
  lessonTip.textContent = `💡 ${card.tip}`;
  lessonProgressBar.style.width = `${((lessonIndex + 1) / total) * 100}%`;
  lessonNextBtn.textContent = lessonIndex === total - 1 ? "Start Quiz" : "Next Card";
}

function beginQuizNow() {
  currentIndex = 0;
  correctCount = 0;
  sessionCoins = 0;
  quizLevelLabel.textContent = `Level ${activeLevel.id} · ${activeLevel.title}`;
  showScreen("quiz");
  loadQuestion();
}

function loadQuestion() {
  const q = activeLevel.questions[currentIndex];
  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";
  feedbackBox.className = "feedback hidden";

  const pct = (currentIndex / activeLevel.questions.length) * 100;
  progressBar.style.width = `${pct}%`;

  const shuffled = [...q.options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  shuffled.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => checkAnswer(btn, opt));
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, chosen) {
  const q = activeLevel.questions[currentIndex];
  const allBtns = optionsContainer.querySelectorAll(".option-btn");

  allBtns.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === q.answer) {
      btn.classList.add("correct");
    }
  });

  if (chosen === q.answer) {
    correctCount += 1;
    sessionCoins += 10;
    feedbackBox.className = "feedback correct";
    feedbackTitle.textContent = "Nice! +10 coins";
    feedbackText.textContent = q.explanation;
  } else {
    selectedBtn.classList.add("wrong");
    feedbackBox.className = "feedback wrong";
    feedbackTitle.textContent = `Answer: ${q.answer}`;
    feedbackText.textContent = q.explanation;
  }
}

function finishLevel() {
  progressBar.style.width = "100%";

  const totalEarned = sessionCoins + activeLevel.bonusCoins;
  state.coins += totalEarned;

  if (!state.completedLevels.includes(activeLevel.id)) {
    state.completedLevels.push(activeLevel.id);
  }

  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let streakMsg = "";

  if (state.lastPlayDate === today) {
    streakMsg = "You already extended your streak today — come back tomorrow to keep it going!";
  } else if (state.lastPlayDate === yesterday) {
    state.streak += 1;
    state.lastPlayDate = today;
    streakMsg = "Streak extended for today! 🔥";
  } else {
    state.streak = 1;
    state.lastPlayDate = today;
    streakMsg = "Daily streak started! Come back tomorrow for Day 2.";
  }

  saveState();

  resultTitle.textContent = `Level ${activeLevel.id} Complete!`;
  resultSummary.textContent = `You got ${correctCount} out of ${activeLevel.questions.length} right (+${activeLevel.bonusCoins} bonus coins).`;
  rewardCoins.innerHTML = `<span class="coin-icon"></span>+${totalEarned}`;
  rewardStreak.textContent = `🔥 ${state.streak}`;
  streakNote.textContent = streakMsg;

  showScreen("result");
}

function openCertificate() {
  const savedName = state.userName || "";
  certNameInput.value = savedName;
  certDisplayName.textContent = savedName.trim() || "Future Neuroscientist";
  certDateEl.textContent = `Completed ${new Date().toLocaleDateString()}`;
  showScreen("cert");
}

// ===== EVENT LISTENERS =====
lessonNextBtn.addEventListener("click", () => {
  lessonIndex += 1;
  if (lessonIndex < activeLessonCards.length) {
    showLessonCard();
  } else {
    beginQuizNow();
  }
});

skipLessonBtn.addEventListener("click", beginQuizNow);
quitLessonBtn.addEventListener("click", () => showScreen("map"));

nextBtn.addEventListener("click", () => {
  currentIndex += 1;
  if (currentIndex < activeLevel.questions.length) {
    loadQuestion();
  } else {
    finishLevel();
  }
});

quitQuizBtn.addEventListener("click", () => showScreen("map"));
backToMapBtn.addEventListener("click", () => showScreen("map"));
miniAvatarEl.addEventListener("click", () => showScreen("shop"));

certNameInput.addEventListener("input", () => {
  state.userName = certNameInput.value;
  certDisplayName.textContent = certNameInput.value.trim() || "Future Neuroscientist";
  saveState();
});

certBackBtn.addEventListener("click", () => showScreen("map"));
certPrintBtn.addEventListener("click", () => window.print());

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.screen));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeShopFilter = btn.dataset.slot;
    renderShop();
  });
});

// Start on Map Screen
showScreen("map");
