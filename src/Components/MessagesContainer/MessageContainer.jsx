import MessageCard from "../MessageCard/MessageCard"
import './MessageContainer.css'

function MessageContainer() {
    return (
        <div className="msg-container">
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'User'}
                color={'white'}
                fecha={'10/23/2020'}
                message={`Hey guys, I'm new here!`}
                pinned={false}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'Dawn'}
                color={'white'}
                fecha={'10/23/2020'}
                message={`Hey, I'm new here too!`}
                pinned={false}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'Sanctuary'}
                color={'blue'}
                fecha={'10/23/2020'}
                message={`Hey. Welcome to our server`}
                pinned={false}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'Tewlve'}
                color={'green'}
                fecha={'10/23/2020'}
                message={`Hello everyone! How's it going`}
                pinned={false}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'User'}
                color={'white'}
                fecha={'10/23/2020'}
                message={`Thank you @Sanctuary`}
                pinned={true}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'Yotsube'}
                color={'white'}
                fecha={'10/23/2020'}
                message={`I'm doing well. What about yourself?`}
                pinned={false}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'Tewlve'}
                color={'green'}
                fecha={'10/23/2020'}
                message={`8ball! How am I doing today?`}
                pinned={false}
                bot={false}/>
            <MessageCard
                avatar={'https://archive.siasat.com/wp-content/uploads/2021/05/Discord.jpg'}
                usuario={'Rinon'}
                color={'purple'}
                fecha={'10/23/2020'}
                message={`Yes.`}
                pinned={false}
                bot={true}/>
        </div>
    )
}

export default MessageContainer