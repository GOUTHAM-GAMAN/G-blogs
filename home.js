import express from "express";
const app = express();
const port=3000;
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

let blogs=[
    {
        title:"My First Blog",
        content:"This is the content of my first blog post.",
        id:0
        
    },
    {
        title:"My Second Blog",
        content:"This is the content of my second blog post.",
        id:1
    }
];


app.get('/',(req,res)=>{
    res.render("home.ejs",{blogs:blogs});
});

app.get('/create',(req,res)=>{
    res.render("create.ejs");
});

app.get('/edit/:id', (req, res) => {

    const id = Number(req.params.id);

    const blog = blogs[id];
    if (!blog) {
        return res.status(404).send("Blog not found");
    }
    else res.render('edit.ejs', { b: blog, id: id });

});

app.post('/edit/:id',(req,res)=>{
    const bid = parseInt(req.params.id);     
    const blog = blogs[bid];
    if (blog) {
        blog.title = req.body.title;
        blog.content = req.body.content;
        res.redirect('/');
    }
    else {
        res.status(404).send("Blog not found");
    }
});

app.post('/submit',(req,res)=>{
    // Handle form submission and save the blog post
    const { title, content } = req.body;
    const id = blogs.length; // Assign a unique ID based on the current length of the blogs array
    blogs.push({ title, content, id });
    res.redirect('/');
});
app.get('/delete/:id', (req, res) => {
    const id = Number(req.params.id);
    const last = blogs.length - 1;

    if (id >= 0 && id <= last) {
        [blogs[id], blogs[last]] = [blogs[last], blogs[id]];

        blogs.pop();

        if (id < blogs.length) {
            blogs[id].id = id;
        }
    }

    res.redirect('/');
});
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});