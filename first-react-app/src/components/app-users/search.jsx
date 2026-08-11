export default function Search({ search, change }) {
    return (
        <div>
            <input
                type="text"
                className="border rounded-sm p-2 w-80"
                placeholder="search user..."
                value={search}
                onChange={(e) => change(e)}
            />
        </div>
    );
}
