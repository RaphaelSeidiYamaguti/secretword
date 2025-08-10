import './StartScreen.css'
const StartScreen = ({startGame}) => {
  return (
    <div className='start'>
        <h1>Secrete Word</h1>
        <p>clique no botão abaixo para começar</p>
        <button onClick={startGame}>Começar o jogo</button>
    </div>
  )
}

export default StartScreen