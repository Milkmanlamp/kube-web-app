import{Database} from "bun:sqlite";
const db = new Database("users.db");
db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, firstName TEXT, lastName TEXT)");

export const getUsers = () => db.query("SELECT * FROM users").all();

export const addUser = (firstName, lastName) => {
    db.query("INSERT INTO users (firstName, lastName) VALUES ($first, $last)").run({ 
        $first: firstName, 
        $last: lastName 
    });
};

