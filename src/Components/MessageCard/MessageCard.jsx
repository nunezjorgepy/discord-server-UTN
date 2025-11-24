import './MessageCard.css'


function MessageCard(props) {
    /* Los props requeridos son: avatar, usuario, fecha, mensaje, color_usuario, bot, pinned */
    const bgColor = props.pinned ? 'gray' : 'transparent'

    return (
        <div className='main-message-container'
        style={{backgroundColor: bgColor}}>
            {/* Avatar */}
            <div className="avatar">
                <img src={props.avatar} alt="Avatar" />
            </div>

            {/* Message Container */}
            <div className="message-container">
                <div className="message-info">
                    {/* User */}
                    <div
                    style={
                        {
                            color: props.color
                        }
                    }
                    className="message-user">
                        {props.usuario}</div>
                    {props.bot && <span className='bot'>BOT</span>}
                    {/* Date */}
                    <div className="message-date">{props.fecha}</div>
                </div>

                {/* Message */}
                <span className="message">{props.message}</span>
            </div>
        </div>
    )
}

export default MessageCard