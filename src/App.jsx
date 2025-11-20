import {useState} from 'react';
import {quizQuestions} from './data/data.js';
import {QuestionCard} from './components/questionCard/questionCard.jsx';
import {ResultCard} from './components/resultCard/resultCard.jsx';
import './App.css'


function App(){
	const [currentQuestionIndex,setCurrentQuestionIndex] = useState(0);

	const [isCurrentScore, setCurrentScore] = useState(0);

	const [isOver, setIsOver] = useState(false);


	const currentQuestion = quizQuestions[currentQuestionIndex];

	const handleAnswerSelect = (selectedAnswer) => {

		const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

		if(isCorrect){
			setCurrentScore(isCurrentScore => isCurrentScore + 1);
		}

		if((currentQuestionIndex + 1) < quizQuestions.length){

		setCurrentQuestionIndex(currentQuestionIndex => currentQuestionIndex+1);
		}
		else{
			setIsOver(true);
		}

	}


	const handleRestart = () =>{
		setCurrentQuestionIndex(0);
		setCurrentScore(0);
		setIsOver(false);
	}




	return (
		<div className="quiz-container">
			{
				isOver?(
					<ResultCard score={isCurrentScore} totalQuestion={quizQuestions.length} onRestart={handleRestart} />)
				:
					(<QuestionCard question={currentQuestion} onAnswerSelect={handleAnswerSelect}/>)
			}
		</div>
		)
}


export default App;