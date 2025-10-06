import { Component } from "react";
import ReactDOM from "react-dom";



class Modal extends Component {

  constructor(props) {
    super(props)

    this.popupContainer = document.createElement("div");

    document.body.appendChild(this.popupContainer);
  }

  componentWillUnmount = () => {
    document.body.removeChild(this.popupContainer);
  }

  render () {

    return ReactDOM.createPortal (
      <div className="modal" onClick={this.props.close}>
        <div>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquam asperiores molestias recusandae debitis rem iste repellendus illo eius maiores, soluta quod, culpa, nihil blanditiis autem itaque harum vero explicabo? Corporis?</p>
          <button>Fermer le Modal</button>
        </div>
      </div>,
      this.popupContainer
    )
  }
}

export default Modal;
