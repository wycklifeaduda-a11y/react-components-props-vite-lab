function Article({ title, date = "January 1, 1970", preview, minutes }) {
    let readTime = null;

    if (typeof minutes === "number") {
        if (minutes < 30) {
            const cups = "☕️".repeat(Math.ceil(minutes / 5));
            readTime = `${cups} ${minutes} min read`;
        } else {
            const bentos = "🍱".repeat(Math.ceil(minutes / 10));
            readTime = `${bentos} ${minutes} min read`;
        }
    }

    return (
        <article>
            <h3>{title}</h3>
            <small>{date}</small>
            {readTime && <small> · {readTime}</small>}
            <p>{preview}</p>
        </article>
    );
}

export default Article;