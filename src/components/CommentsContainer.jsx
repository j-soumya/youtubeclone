
const commentsData = [
    {
        name: "User1",
        text: "Lorem ipsum dolor sit amet, consectetur adip",
        replies: [],
    },
    {
        name: "User2",
        text: "Lorem ipsum dolor sit amet, consectetur adip",
        replies: [
            {
                name: "User1",
                text: "Lorem ipsum dolor sit amet, consectetur adip",
                replies: [
                    {
                        name: "User3",
                        text: "Lorem ipsum dolor sit amet, consectetur adip",
                        replies: [],
                    },
                ],
            },
        ],
    },
    {
        name: "User10",
        text: "Lorem ipsum dolor sit amet, consectetur adip",
        replies: [
            {
                name: "User10",
                text: "Lorem ipsum dolor sit amet, consectetur adip",
                replies: [
                    {
                        name: "User13",
                        text: "Lorem ipsum dolor sit amet, consectetur adip",
                        replies: [
                            {
                                name: "User11",
                                text: "Lorem ipsum dolor sit amet, consectetur adip",
                                replies: [
                                    {
                                        name: "User16",
                                        text: "Lorem ipsum dolor sit amet, consectetur adip",
                                        replies: [
                                            {
                                                name: "User17",
                                                text: "Lorem ipsum dolor sit amet, consectetur adip",
                                                replies: [],
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: "User19",
        text: "Lorem ipsum dolor sit amet, consectetur adip",
        replies: [],
    },
]
const Comment = ( { data }) => {
    const { name, text } = data;
    return (<div className="flex bg-gray-50 shadow-sm p-2 my-2 rounded-lg">
         <img
            className="h-8"
            alt="user"
            src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
            />
            <div className="px-3">
                <p className="font-bold">{name}</p>
                <p>{text}</p>
            </div>
    </div>)
}

const CommentsList = ({ comments }) => {
    return comments.map((comment,index) => (
            <div key={index} className="mb-10">
            <Comment data={comment} />
            <div className="pl-5 border-l-2 border-l-black ml-5">
                <CommentsList comments={comment.replies} />
                </div>
            </div>
        ))      
}

const CommentsContainer = () => {
    return (
        <div className="p-2 m-5">
            <h1 className="font-bold text-xl">Comments:</h1>
            <CommentsList comments={commentsData} />
        </div>
    )
}

export default CommentsContainer;