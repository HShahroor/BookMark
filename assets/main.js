const inputs = Array.from(document.querySelectorAll(".form-control"));
const BookMarkform = document.querySelector(".BookMarkform");
const removeAllBtn = document.querySelector(".removeAll");
const searchInput = document.querySelector(".search-input");
const DangerText = document.querySelectorAll(".text-danger");
const addBtn = document.querySelector(".add");

let sites = JSON.parse(localStorage.getItem("sites") || "[]");
let editIndex = null;


const cancelBtn = document.createElement("button");
cancelBtn.type = "button";
cancelBtn.classList.add("btn", "btn-outline-secondary", "cancelBtn");
cancelBtn.style.display = "none";
cancelBtn.textContent = "Cancel";
BookMarkform.appendChild(cancelBtn);



const validatesitename = () => {
    const regex = /^[A-Z][a-zA-Z]{2,}$/;
    if (!regex.test(inputs[0].value)) {
        inputs[0].classList.add('is-invalid');
        inputs[0].classList.remove('is-valid');
        DangerText[0].textContent = "Site name must start with uppercase letter";
        return false;
    } else {
        inputs[0].classList.remove('is-invalid');
        inputs[0].classList.add('is-valid');
        DangerText[0].textContent = "";
        return true;
    }
};
inputs[0].addEventListener("input", validatesitename);


const validateEmail = () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(inputs[2].value)) {
        inputs[2].classList.add('is-invalid');
        inputs[2].classList.remove('is-valid');
        DangerText[1].textContent = "Invalid Email format";
        return false;
    } else {
        inputs[2].classList.remove('is-invalid');
        inputs[2].classList.add('is-valid');
        DangerText[1].textContent = "";
        return true;
    }
};
inputs[2].addEventListener("input", validateEmail);


const validatePassword = () => {
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!regex.test(inputs[3].value)) {
        inputs[3].classList.add('is-invalid');
        inputs[3].classList.remove('is-valid');
        DangerText[2].textContent = "Password must be at least 8 chars, include a number & uppercase letter";
        return false;
    } else {
        inputs[3].classList.remove('is-invalid');
        inputs[3].classList.add('is-valid');
        DangerText[2].textContent = "";
        return true;
    }
};
inputs[3].addEventListener("input", validatePassword);


const displaysites = () => {
    const results = sites.map((site, index) => {
        return `<tr>
            <td>${index}</td>
            <td>${site.sitename}</td>
            <td>${site.siteURL}</td>
            <td>${site.UserEmail}</td>
            <td>${site.UserPassword}</td>
            <td>
                <button class='btn btn-outline-warning' onclick='editBookMark(${index})'>Edit</button>
                <button class='btn btn-outline-danger' onclick='removeBookMark(${index})'>Remove</button>
            </td>
        </tr>`;
    }).join('');
    document.querySelector(".sites-data").innerHTML = results;
};
displaysites();

const removeBookMark = (index) => {
    sites.splice(index, 1);
    localStorage.setItem("sites", JSON.stringify(sites));
    displaysites();
};


removeAllBtn.addEventListener('click', function () {
    localStorage.removeItem("sites");
    sites = [];
    displaysites();
});


window.editBookMark = (index) => {
    const bookmark = sites[index];
    inputs[0].value = bookmark.sitename;
    inputs[1].value = bookmark.siteURL;
    inputs[2].value = bookmark.UserEmail;
    inputs[3].value = bookmark.UserPassword;

    editIndex = index;
    addBtn.textContent = "Update";
    addBtn.classList.remove("btn-outline-info");
    addBtn.classList.add("btn-success");
    cancelBtn.style.display = "inline-block"; 
};


cancelBtn.addEventListener("click", () => {
    BookMarkform.reset();
    inputs.forEach(input => input.classList.remove("is-valid"));
    editIndex = null;
    addBtn.textContent = "Add";
    addBtn.classList.remove("btn-success");
    addBtn.classList.add("btn-outline-info");
    cancelBtn.style.display = "none"; 
});


BookMarkform.addEventListener("submit", (e) => {
    e.preventDefault();

    let isvalid = validatesitename() && validateEmail() && validatePassword();
    if (!isvalid) return;

    const site = {
        sitename: inputs[0].value,
        siteURL: inputs[1].value,
        UserEmail: inputs[2].value,
        UserPassword: inputs[3].value,
    };

    if (editIndex === null) {
        sites.push(site);
    } else {
        sites[editIndex] = site;
        editIndex = null;
        addBtn.textContent = "Add";
        addBtn.classList.remove("btn-success");
        addBtn.classList.add("btn-outline-info");
        cancelBtn.style.display = "none";
    }

    localStorage.setItem("sites", JSON.stringify(sites));
    BookMarkform.reset();
    inputs.forEach(input => input.classList.remove("is-valid"));
    displaysites();
});


searchInput.addEventListener("input", () => {
    const filterText = searchInput.value.toLowerCase();  //هاي عشان اذا حدا مثلا كتب A عادي تشتغل لانو لو ما حطيناها و كتب اي كابيتا ما بتشتغل
    const filteredSites = sites.filter((site) => site.sitename.toLowerCase().includes(filterText)); //هاي بتبين اذا ترو او فولس هل هاي القيميه موجوده او لا
    const results = filteredSites.map((site, index) => {
        return `<tr>
            <td>${index}</td>
            <td>${site.sitename}</td>
            <td>${site.siteURL}</td>
            <td>${site.UserEmail}</td>
            <td>${site.UserPassword}</td>
            <td>
                <button class='btn btn-outline-warning' onclick='editBookMark(${index})'>Edit</button>
                <button class='btn btn-outline-danger' onclick='removeBookMark(${index})'>Remove</button>
            </td>
        </tr>`;
    }).join('');
    document.querySelector(".sites-data").innerHTML = results;
});
