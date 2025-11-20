import styles from './questionCard.module.css'

export function QuestionCard ({question, onAnswerSelect}){

	return (
		<div className={styles.questionCard}>

			<h2>
				{question.questionText}
			</h2>
			<div className={styles.optionsContainer}>
				{
				question.options.map(option => (
					<button className={styles.optionButton} key={option} onClick = {(() => onAnswerSelect(option))} >
						{option}
					</button>))
				}
			</div>
		</div>
		)

}



//export default QuestionCard;