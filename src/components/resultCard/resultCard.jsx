import styles from './resultCard.module.css';

export function ResultCard ({score, totalQuestion, onRestart}){
	return (
			<div className={styles.resultsContainer}>
				<h3 className={styles.scoreText}>
					You Scored {score} out of {totalQuestion}
				</h3>

				<button className={styles.restartButton} onClick={onRestart}>
					PLAY AGAIN
				</button>
			</div>
		)
}

//export default ResultCard;