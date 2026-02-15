import React, { useState } from 'react';
import './App.css'

const gameData = {
  start: {
    id: 'start',
    image: 'src/assets/castle.webp',
    text: "Un meurtre a eu lieu dans le manoir Dubois. La victime : M. Dubois, riche entrepreneur. Vous êtes le détective chargé de l'enquête. Par où commencez-vous ?",
    choices: [
      {text: "Examiner la scène de crime", next: 'scene_crime' },
      { text: "Interroger les suspects", next: 'interroger_suspects' },
    ]
},

scene_crime: {
    id: 'scene_crime',
    image: 'src/assets/crimeScene.webp',
    text: "Vous arrivez dans le bureau où le corps a été découvert. Vous remarquez un verre renversé et une fenêtre entrouverte.",
    clue: "verre_poison",
    choices: [
      { text: "Analyser le verre", next: 'analyser_verre' },
      { text: "Examiner la fenetre", next: 'examiner_fenetre' }
    ]
},

analyser_verre: {
    id: 'analyser_verre',
    image: 'src/assets/wine.webp',
    text: "Vous découvrez du poison dans le verre, après l'avoir analyser, vous en déduisez que c'est du poison rare.",
    clue: "poison_rare",
    choices: [
      { text: "Continuer l'enquête - Interroger les suspects", next: 'interroger_suspects' },
      { text: "Accuser quelqu'un maintenant", next: 'accusation_prematuree' }
    ]
},

examiner_fenetre: {
  id: 'examiner_fenetre',
  image: 'src/assets/footsteps.webp',
  text: "La fenêtre donne sur le jardin. Vous trouvez des traces de pas dans la boue fraîche.",
  clue: "empreintes_jardin",
  choices: [
    { text: "Suivre les traces dans le jardin", next: 'suivre_traces' },
    { text: "Retourner interroger les suspects", next: 'interroger_suspects' }
  ]
},

suivre_traces: {
  id: 'suivre_traces',
  image: 'src/assets/trail.webp',
  text: "Les empreintes mènent jusqu'au jardin puis disparaissent près d'un massif de fleurs. Quelqu'un est clairement sorti par cette fenêtre.",
  clue: "passage_fenetre",
  choices: [
    { text: "Interroger les suspects sur leurs déplacements", next: 'interroger_suspects' },
    { text: "Retourner examiner la scène de crime", next: 'retour_scene_crime' }
  ]
},

retour_scene_crime: {
  id: 'retour_scene_crime',
  image: 'src/assets/crimeScene.webp',
  text: "Vous revenez sur la scène de crime avec un œil neuf. Vous avez déjà examiné le verre et la fenêtre. Rien de nouveau à découvrir ici.",
  choices: [
    { text: "Interroger les suspects sur leurs déplacements", next: 'interroger_suspects' }
  ]
},

interroger_suspects: {
    id: 'interroger_suspects',
    image: 'src/assets/suspects.webp',
    text: "Quatre suspects sont présents : Marie (l'héritière), Jean (le majordome), Sophie (l'associée), et Paul (l'ex-conjoint). Qui interrogez-vous ?",
    choices: [
      { text: " Interroger Marie - L'héritière", next: 'interroger_marie' },
      { text: "Interroger Jean - Le majordome", next: 'interroger_jean' },
      { text: " Interroger Sophie - l'associée", next: 'interroger_sophie' },
      { text: "Interroger Paul - l'ex-conjoint", next: 'interroger_paul' }
    ]
  },

interroger_marie: {
  id: 'interroger_marie',
  image: '',
  text: "Marie semble nerveuse. Elle dit qu'elle était dans sa chambre toute la soirée, mais vous remarquez de la boue sur ses chaussures.",
  clue: "marie_boue",
  choices: [
    { text: "La confronter sur la boue", next: 'marie_confrontation' },
    { text: "Interroger quelqu'un d'autre", next: 'interroger_suspects' }
    ]
  },

interroger_jean: {
  id: 'interroger_jean',
  image: '',
  text: "Jean, le majordome, semble calme et posé. Il explique qu'il servait le thé à M. Dubois juste avant sa mort. Il mentionne avoir vu Sophie, l'associée, discuter violemment avec la victime plus tôt dans la journée.",
  clue: "jean_temoin",
  choices: [
    { text: "L'accuser d'avoir empoisonné le thé", next: 'mauvaise_fin_jean' },
    { text: "Interroger un autre suspect", next: 'interroger_suspects' }
  ]
},

interroger_sophie: {
  id: 'interroger_sophie',
  image: '',
  text: "Sophie, l'associée de M. Dubois, est visiblement agacée. Elle admet avoir eu une dispute avec lui au sujet d'un contrat important. Elle dit : 'Il voulait me voler mon travail, mais je ne l'ai pas tué pour autant !'",
  clue: "sophie_dispute",
  choices: [
    { text: "L'accuser du meurtre", next: 'bonne_fin' },
    { text: "Interroger un autre suspect", next: 'interroger_suspects' }
  ]
},

interroger_paul: {
  id: 'interroger_paul',
  image: '',
  text: "Paul, l'ex-conjoint, semble triste mais pas surpris. Il révèle que M. Dubois l'avait ruiné financièrement lors de leur divorce. 'Je le détestais, c'est vrai, mais je n'étais même pas là ce soir-là', affirme-t-il.",
  clue: "paul_alibi",
  choices: [
    { text: "L'accuser quand même", next: 'mauvaise_fin_paul' },
    { text: "Interroger quelqu'un d'autre", next: 'interroger_suspects' }
  ]
},

  marie_confrontation: {
    id: 'marie_confrontation',
    image: '',
    text: "Marie craque et avoue être sortie dans le jardin, mais pour fumer en cachette. Elle vous montre son paquet de cigarettes.",
    choices: [
      { text: "Continuer l'enquête", next: 'suite_enquete' },
      { text: "L'accuser quand même", next: 'mauvaise_fin_marie' }
    ]
  },

  bonne_fin: {
    id: 'bonne_fin',
    image: '',
    text: "Bravo ! Vous avez rassemblé assez de preuves. Sophie avoue avoir empoisonné M. Dubois après qu'il ait tenté de lui voler son contrat. Elle avait accès à des poisons rares grâce à ses contacts professionnels. Justice est faite !",
    choices: [
      { text: "Recommencer", next: 'start' }
    ]
  },

  mauvaise_fin_marie: {
    id: 'mauvaise_fin_marie',
    image: '',
    text: "Vous accusez Marie à tort. Le vrai coupable s'échappe. L'enquête est un échec.",
    choices: [
      { text: "Recommencer", next: 'start' }
    ]
  },

  accusation_prematuree: {
    id: 'accusation_prematuree',
    image: '',
    text: "Vous n'avez pas assez d'indices pour une accusation solide. L'affaire est classée.",
    choices: [
      { text: "Recommencer", next: 'start' }
    ]
  },

  suite_enquete: {
    id: 'suite_enquete',
    image: '',
    text: "Vous continuez votre enquête. Vous avez plusieurs pistes : les empreintes de Marie dans le jardin, le témoignage de Jean sur Sophie, et le poison rare. Que faites-vous ?",
    choices: [
      { text: "Accuser Sophie du meurtre", next: 'bonne_fin' },
      { text: "Continuer à interroger les suspects", next: 'interroger_suspects' }
    ]
  },

  mauvaise_fin_jean: {
    id: 'mauvaise_fin_jean',
    image: '',
    text: "Vous accusez Jean, mais vous n'avez aucune preuve qu'il ait empoisonné le thé. Il est relâché et le vrai coupable s'échappe. Échec de l'enquête.",
    choices: [
      { text: "Recommencer", next: 'start' }
    ]
  },

  mauvaise_fin_paul: {
    id: 'mauvaise_fin_paul',
    image: '',
    text: "Vous accusez Paul, mais son alibi se confirme : il était à l'autre bout de la ville. Le vrai coupable reste libre. Enquête ratée.",
    choices: [
      { text: "Recommencer", next: 'start' }
    ]
  },
};

export default function DetectiveGame() {
  const [currentSituation, setCurrentSituation] = useState('start');
  const [collectedClues, setCollectedClues] = useState([]);

  const situation = gameData[currentSituation];

  const handleChoice = (nextSituation) => {
    if (situation.clue && !collectedClues.includes(situation.clue)) {
      setCollectedClues([...collectedClues, situation.clue]);
    }
    
    setCurrentSituation(nextSituation);
  };

  return (
    <div className="detective-container">
      <div className="detective-window">
        <div className="detective-header">
          Murder Mystery
        </div>

        <div className="detective-content">
          
          <div className="detective-image-box">
            {situation.image.startsWith('src/') ? (
              <img src={situation.image} alt="Situation" />
            ) : (
              <div className="detective-emoji">{situation.image}</div>
            )}
          </div>

          
          <p className="detective-text">{situation.text}</p>

          
          {collectedClues.length > 0 && (
            <div className="detective-clues-box">
              <strong>Indices collectés :</strong> {collectedClues.length}
            </div>
          )}

          <div className="detective-choices-container">
            {situation.choices.map((choice, index) => (
              <button
                key={index}
                onClick={() => handleChoice(choice.next)}
                className="detective-choice-button"
              >
                {choice.text}
              </button>
            ))}
          </div>

          {situation.choices.length === 0 && (
            <div className="detective-end-message">
              <p>Fin de l'enquête</p>
              <button 
                onClick={() => {
                  setCurrentSituation('start');
                  setCollectedClues([]);
                }}
                className="detective-choice-button"
              >
                Recommencer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
