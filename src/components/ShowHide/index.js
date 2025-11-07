// Write your code here
import './index.css'
import {Component} from 'react'

class ShowHide extends Component {
  state = {isOn: false, isLast: false}

  textName = () => {
    this.setState(e => ({isOn: !e.isOn}))
  }

  textNamee = () => {
    this.setState(e => ({isLast: !e.isLast}))
  }

  render() {
    const {isOn, isLast} = this.state

    const paraText = isOn ? 'Joe' : null
    const para = isOn ? 'para' : null
    const paraTeext = isLast ? 'Jonas' : null
    const paraa = isLast ? 'paraa' : null

    return (
      <div className="con">
        <div className="con1">
          <h1 className="head">Show/Hide</h1>
          <div className="con2">
            <div className="con22">
              <button className="but" type="button" onClick={this.textName}>
                Show/Hide Firstname
              </button>
              <p className={para}>{paraText}</p>
            </div>
            <div className="con22">
              <button className="but" type="button" onClick={this.textNamee}>
                Show/Hide Lastname
              </button>
              <p className={paraa}>{paraTeext}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default ShowHide
