import Article from "./Article";

function ArticleList({ posts = [] }) {
    return (
        <main>
            {posts.map((post, index) => (
                <Article
                    key={post.id ?? index}
                    title={post.title}
                    date={post.date}
                    preview={post.preview}
                    minutes={post.minutes}
                />
            ))}
        </main>
    );
}

export default ArticleList;