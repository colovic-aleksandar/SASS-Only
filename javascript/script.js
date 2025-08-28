
if (document.querySelector(".drag-area")) {

    const dropArea = document.querySelector(".drag-area");
    const dragText = dropArea.querySelector("header"),
        button = dropArea.querySelector("button"),
        input = dropArea.querySelector("input");

    let file; //this is a global variable and we'll use it inside multiple functions
    if (button !== null) {
        button.onclick = () => {
            input.click(); //if user click on the button then the input also clicked
        }
    }
    if (input !== null) {
        input.addEventListener("change", function () {
            //getting user select file and [0] this means if user select multiple files then we'll select only the first one
            file = this.files[0];
            dropArea.classList.add("active");
            showFile(); //calling function
        });
    }
    if (dropArea !== null) {
        //If user Drag File Over DropArea
        dropArea.addEventListener("dragover", (event) => {
            event.preventDefault(); //preventing from default behaviour
            dropArea.classList.add("active");
            dragText.textContent = "Release to Upload File";
        });

        //If user leave dragged File from DropArea
        dropArea.addEventListener("dragleave", () => {
            dropArea.classList.remove("active");
            dragText.textContent = "Drag & Drop to Upload File";
        });

        //If user drop File on DropArea
        dropArea.addEventListener("drop", (event) => {
            event.preventDefault(); //preventing from default behaviour
            //getting user select file and [0] this means if user select multiple files then we'll select only the first one
            file = event.dataTransfer.files[0];
            showFile(); //calling function
        });
    }
    function showFile() {
        let fileType = file.type; //getting selected file type
        let validExtensions = ["image/jpeg", "image/jpg", "image/png", "application/msword", "application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]; //adding some valid image extensions in array
        if (validExtensions.includes(fileType)) { //if user selected file is an image file
            let fileReader = new FileReader(); //creating new FileReader object
            fileReader.onload = () => {
                let fileURL = fileReader.result; //passing user file source in fileURL variable
                let imgTag = `<img src="${fileURL}" alt="">`; //creating an img tag and passing user selected file source inside src attribute
                dropArea.innerHTML = imgTag; //adding that created img tag inside dropArea container
            }
            fileReader.readAsDataURL(file);
        } else {
            alert("This is not an valid file!");
            dropArea.classList.remove("active");
            dragText.textContent = "Drag & Drop to Upload File";
        }
    }

}
if (document.querySelector(".icon-arrowlft")) {
    let arrow = document.querySelector(".icon-arrowlft");
    let circle = document.querySelector(".icon-circle");
    circle.addEventListener("mouseover", () => {
        circle.style.background = "#5d21d2";
        circle.style.opacity = "0.15"
    });
    circle.addEventListener("mouseleave", () => {
        circle.style.background = "#6132a8";
        circle.style.opacity = "0.05"
    });

    arrow.addEventListener("mouseover", () => {
        circle.style.background = "#5d21d2";
        circle.style.opacity = "0.15"
    });
    arrow.addEventListener("mouseleave", () => {
        circle.style.background = "#6132a8";
        circle.style.opacity = "0.05"
    });
    arrow.addEventListener("click", () => {
        window.location = "../predmeti/predmeti-prisustvo.html";
    });
    circle.addEventListener("click", () => {
        window.location = "../predmeti/predmeti-prisustvo.html";
    });


}