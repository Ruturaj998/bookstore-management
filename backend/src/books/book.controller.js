const Book = require("./book.model");

function validCover(value) {
    if (typeof value !== "string") return false;
    if (/^[\w.-]+\.png$/i.test(value)) return true;
    const match = value.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!match) return false;
    const bytes = Buffer.from(match[2], "base64");
    if (bytes.length > 262144 || bytes.toString("base64") !== match[2]) return false;
    if (match[1] === "jpeg") return bytes.length > 3 && bytes.subarray(0, 3).toString("hex") === "ffd8ff";
    if (match[1] === "png") return bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
    return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
}

const postABook = async (req, res) => {
    try {
        if (!validCover(req.body?.coverImage)) return res.status(400).json({ message: "Invalid book cover." });
        const newBook = new Book(req.body);
        await newBook.save();
        res.status(200).send({message: "Book posted successfully", book: newBook})
    } catch (error) {
        console.error("Error creating book", error);
        res.status(500).send({message: "Failed to create book"})
    }
}

const getAllBooks =  async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1});
        res.status(200).send(books)
        
    } catch (error) {
        console.error("Error fetching books", error);
        res.status(500).send({message: "Failed to fetch books"})
    }
}

const getSingleBook = async (req, res) => {
    try {
        const {id} = req.params;
        const book =  await Book.findById(id);
        if(!book){
            return res.status(404).send({message: "Book not Found!"})
        }
        res.status(200).send(book)
        
    } catch (error) {
        console.error("Error fetching book", error);
        res.status(500).send({message: "Failed to fetch book"})
    }

}

const UpdateBook = async (req, res) => {
    try {
        const {id} = req.params;
        if (req.body?.coverImage !== undefined && !validCover(req.body.coverImage)) return res.status(400).json({ message: "Invalid book cover." });
        const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if(!updatedBook) {
            return res.status(404).send({message: "Book is not Found!"})
        }
        res.status(200).send({
            message: "Book updated successfully",
            book: updatedBook
        })
    } catch (error) {
        console.error("Error updating a book", error);
        res.status(500).send({message: "Failed to update a book"})
    }
}

const deleteABook = async (req, res) => {
    try {
        const {id} = req.params;
        const deletedBook =  await Book.findByIdAndDelete(id);
        if(!deletedBook) {
            return res.status(404).send({message: "Book is not Found!"})
        }
        res.status(200).send({
            message: "Book deleted successfully",
            book: deletedBook
        })
    } catch (error) {
        console.error("Error deleting a book", error);
        res.status(500).send({message: "Failed to delete a book"})
    }
};

module.exports = {
    postABook,
    getAllBooks,
    getSingleBook,
    UpdateBook,
    deleteABook
}