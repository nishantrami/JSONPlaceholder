function SubChild({ fruits }) {
    return (
        <div>
            {fruits && fruits.length > 0 ? (
                <ul>
                    {fruits.map((fruit, index) => (
                        <li key={index}>{fruit}</li>
                    ))}
                </ul>
            ) : (
                <p></p>
            )}
        </div>
    );
}

export default SubChild;
