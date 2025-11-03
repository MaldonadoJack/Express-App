import express from 'express';
import { faker } from '@faker-js/faker';

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', (req, res) => {
    res.render('home');
});

app.get('/user' , (req, res) => {
    let userId = faker.string.uuid();
    let userName = faker.person.fullName();
    let userEmail = faker.internet.email();
    let userPhone = faker.phone.number();

    res.render('user' , { userId , userEmail , userName , userPhone })
});

app.get('/company' , (req, res) => {
    let companyId = faker.string.uuid();
    let companyName = faker.company.name();
    let companyAddress = faker.location.streetAddress();
    let companyCity = faker.location.city();
    let companyCountry = faker.location.country();

    res.render('company' , { companyId , companyName , companyAddress , companyCity , companyCountry });
});

app.get('/product', (req, res) => {
    let productId = faker.string.uuid();
    let productName = faker.commerce.productName();
    let productPrice = faker.commerce.price();
    let productDepartment = faker.commerce.department();

    res.render('product' , { productId , productName , productPrice , productDepartment });
});

app.get('/books', (req, res) => {
    let bookId = faker.string.uuid();
    let bookName = faker.commerce.productName();
    let bookAuthor = faker.person.fullName();
    let bookGenre = faker.music.genre();
    let bookPublished = faker.date.past({ years: 80 }).getFullYear();

    res.render('books' , { bookId , bookName , bookAuthor , bookGenre , bookPublished })
})

app.listen(3000, () => {
    console.log('server started');
});