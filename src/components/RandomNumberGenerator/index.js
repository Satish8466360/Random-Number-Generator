// Write your code here
import {Component} from 'react'

import './index.css'

class RandomNumberGenerator extends Component {
    state = {
    randomNum: 0
}
onClickGenerateBtn = () => {
    const randomNumber = Math.ceil(Math.random()*100)
    this.setState({randomNum: randomNumber})
    }

    
    render() {
       const {randomNum} = this.state
        return (
            <div className="app-container">
                    <div className="app-card">
                        <h1 className="app-heading">Random Number</h1>
                        <p className="app-description">Generate a random number in the range of 0 to 100</p>
                        <button type = "button" className="button" onClick = {this.onClickGenerateBtn}>
                            Generate
                        </button>
                        <p className="number-value">{randomNum}</p>
                    </div>
            </div>
        )
    }
}

export default RandomNumberGenerator