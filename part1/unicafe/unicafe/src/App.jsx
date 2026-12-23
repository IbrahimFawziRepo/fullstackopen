import { useState } from 'react'

// Buttons for rating
const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const StatisticsLine = ({text, value}) => (<tr><td>{text}</td><td>{value}</td></tr>)

// Displays statistics
const Statistic = (props) => {
  const [good, neutral, bad] = props.ratings
  if (good === 0 && neutral === 0 && bad === 0) {
    return (
      <div>No feedback given</div>
    )
  }
  const all = () => good + neutral + bad
  const avg = () => (good - bad) / all()
  const rate = (sample) => (sample / all()) * 100

  return (
  <div>
    <table>
      <tbody>
        <StatisticsLine text='good' value={good}/>
        <StatisticsLine text='neutral' value={neutral}/>
        <StatisticsLine text='bad' value={bad}/>
        <StatisticsLine text='all' value={all()}/>
        <StatisticsLine text='average' value={avg()}/>
        <StatisticsLine text='positive feedback' value={`${rate(good)}%`}/>
      </tbody>
    </table>
  </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const ratings = [good, neutral, bad]
  
  const voteGood = () => setGood(good + 1)
  const voteNeutral = () => setNeutral(neutral + 1)
  const voteBad = () => setBad(bad + 1)
  

  

  return (
    <div>
      <h1>Give Feedback</h1>
      <Button onClick={voteGood} text='good'/>
      <Button onClick={voteNeutral} text='neutral'/>
      <Button onClick={voteBad} text='bad'/>
      <h1>Statistics</h1>
      <Statistic ratings={ratings}/>
      
    </div>
  )
}

export default App