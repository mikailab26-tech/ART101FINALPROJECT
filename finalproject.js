
      $(document).ready(function() {

    // RESOURCE PAGE BUTTON
    $("#resource-page").click(function() {
        window.location.href = "https://basicneeds.ucsc.edu/";
    });


    // FOOD PAGE BUTTON
    $("#to-food-page").click(function() {
        $("#main-page").hide();
        $("#drinks-page").hide();
        $("#food-page").show();
    });


    // DRINKS PAGE BUTTON
    $("#to-drinks-page").click(function() {
        $("#main-page").hide();
        $("#food-page").hide();
        $("#drinks-page").show();
    });


    // BACK TO MAIN BUTTON
    $(".back-btn").click(function() {
        $("#food-page").hide();
        $("#drinks-page").hide();
        $("#main-page").show();
    });


    // FOOD RECIPES
    const foods = {

        bagel: {
            ingredients: ["Cream Cheese", "Butter", "Bagel"]
        },

        croissant: {
            ingredients: ["Croissant", "Ham", "Cheese"]
        },

        cookie: {
            ingredients: ["Flour", "Sugar", "Chocolate Chips"]
        },

        muffin: {
            ingredients: [ "Flour", "Sugar", "Blueberries"]
        }

    };


    // DRINK RECIPES
    const drinks = {

        smoothie: {
            ingredients: ["Ice", "Milk","Strawberry"]
        },

        latte: {
            ingredients: ["Espresso", "Milk"]
        },

        tea: {
            ingredients: ["Tea Bag", "Sugar", "Water"]
        },

        lemonade: {
            ingredients: ["Lemon", "Water", "Sugar"]
        }

    };


    // ALL AVAILABLE FOOD INGREDIENTS
    const foodIngredients = [
        "Cream Cheese",
        "Butter",
        "Cheese",
        "Sugar",
        "Chocolate Chips",
        "Bagel",
        "Blueberries",
        "Croissant",
        "Ham",
        "Flour"
        
    ];


    // ALL AVAILABLE DRINK INGREDIENTS
    const drinkIngredients = [
        "Water",
        "Espresso",
        "Milk",
        "Lemon",
        "Sugar",
        "Ice",
        "Honey",
        "Strawberry",
        "Tea Bag"
    ];


    // INGREDIENT IMAGES
    // Add your ingredient drawings here
    const ingredientImages = {

        "Croissant": "Croissant.PNG",
        "Butter": "Butter.jpg",
        "Chocolate Chips": "Chocochip.png",
        "Bagel": "Bagel.jpg",
        "Cream Cheese": "Cream cheese.png",
        "Cheese": "Cheese.png",
        "Ham": "Ham.png",
        "Blueberries": "Img_0570.png",
        "Ice" : "Ice.png",
        "Water": "Water.png",
        "Sugar": "Sugar.png",
        "Lemon": "Lemon.png",
        "Milk": "Milk.png",
        "Honey": "Honey.png",
        "Espresso": "Espresso.png",
        "Flour": "Flour.png",
        "Strawberry": "Strawberry.png",
        "Tea Bag":"Teabag.png"

        





    };



    // CURRENT RECIPE AND INGREDIENTS
    let currentFood = "";
    let currentDrink = "";

    let addedFood = [];
    let addedDrink = [];


    // DISPLAY INGREDIENT BUTTONS
    function showIngredients(type) {

        let ingredients;
        let container;

        if (type === "food") {

            ingredients = foodIngredients;
            container = $("#food-ingredients");

        } else {

            ingredients = drinkIngredients;
            container = $("#drink-ingredients");

        }

        container.empty();

        ingredients.forEach(function(ingredient) {

            let button = $("<button>")
                .addClass("ingredient")
                .attr("draggable", true)
                .attr("data-ingredient", ingredient);


            // DISPLAY INGREDIENT IMAGE
            if (ingredientImages[ingredient]) {

                button.html(
                    '<img src="' + ingredientImages[ingredient] +
                    '" class="ingredient-image" draggable="false" alt="' +
                    ingredient + '">' +
                    '<p>' + ingredient + '</p>'
                );

            } else {

                button.text(ingredient);

            }

            container.append(button);

        });

    }


    // CHOOSE FOOD
    $(".food-choice").click(function() {

        currentFood = $(this).data("food");
        addedFood = [];

        $("#food-options").hide();
        $("#food-workspace").show();

        $("#selected-food").text(
            "Make a " + currentFood + "!"
        );

        showIngredients("food");
        updateTray("food");

    });


    // CHOOSE DRINK
    $(".drink-choice").click(function() {

        currentDrink = $(this).data("drink");
        addedDrink = [];

        $("#drink-options").hide();
        $("#drink-workspace").show();

        $("#selected-drink").text(
            "Make a " + currentDrink + "!"
        );

        showIngredients("drink");
        updateTray("drink");

    });


    // ADD INGREDIENT
    function addIngredient(type, ingredient) {

        if (type === "food") {

            if (!currentFood) return;
            if (!foodIngredients.includes(ingredient)) return;

            addedFood.push(ingredient);

        } else {

            if (!currentDrink) return;
            if (!drinkIngredients.includes(ingredient)) return;

            addedDrink.push(ingredient);

        }

        updateTray(type);

    }


    // CLICK INGREDIENT TO ADD IT
    $(document).on("click", ".ingredient", function() {

        let ingredient = $(this).data("ingredient");

        let type = $(this).closest("#food-workspace").length
            ? "food"
            : "drink";

        addIngredient(type, ingredient);

    });


    // START DRAGGING INGREDIENT
    $(document).on("dragstart", ".ingredient", function(event) {

        let ingredient = $(this).data("ingredient");

        event.originalEvent.dataTransfer.setData(
            "text/plain",
            ingredient
        );

    });


    // ALLOW INGREDIENTS TO DROP ON TRAY
    $("#food-tray, #drink-tray").on("dragover", function(event) {

        event.preventDefault();

        $(this).addClass("drag-over");

    });


    // REMOVE DRAG HIGHLIGHT
    $("#food-tray, #drink-tray").on("dragleave", function() {

        $(this).removeClass("drag-over");

    });


    // DROP INGREDIENT INTO TRAY
    $("#food-tray, #drink-tray").on("drop", function(event) {

        event.preventDefault();

        $(this).removeClass("drag-over");

        let ingredient = event.originalEvent.dataTransfer.getData(
            "text/plain"
        );

        let type = this.id === "food-tray"
            ? "food"
            : "drink";

        if (ingredient) {

            addIngredient(type, ingredient);

        }

    });


    // UPDATE FOOD OR DRINK TRAY
    function updateTray(type) {

        let items;
        let addedContainer;

        if (type === "food") {

            items = addedFood;

            addedContainer = $("#food-added-ingredients");

            $("#food-display").empty();

            $("#food-feedback")
                .text("")
                .removeClass("success error");

        } else {

            items = addedDrink;

            addedContainer = $("#drink-added-ingredients");

            $("#drink-display").empty();

            $("#drink-feedback")
                .text("")
                .removeClass("success error");

        }

        addedContainer.empty();


        // DISPLAY ADDED INGREDIENTS
        items.forEach(function(ingredient, index) {

            let item = $("<span>")
                .addClass("added-item");


            // DISPLAY IMAGE IF INGREDIENT HAS ONE
            if (ingredientImages[ingredient]) {

                item.html(
                    '<img src="' + ingredientImages[ingredient] +
                    '" class="added-ingredient-image" alt="' +
                    ingredient + '">'
                );

            } else {

                item.text(ingredient + " ");

            }


            // REMOVE INGREDIENT BUTTON
            let removeButton = $("<button>")
                .addClass("remove-ingredient")
                .text("×")
                .attr("type", "button");


            removeButton.click(function() {

                items.splice(index, 1);

                updateTray(type);

            });

            item.append(removeButton);

            addedContainer.append(item);

        });

    }


    // CHECK IF RECIPE IS CORRECT
    function checkRecipe(type) {

        let recipe;
        let selected;
        let feedback;

        if (type === "food") {

            if (!currentFood) return;

            recipe = foods[currentFood].ingredients;

            selected = addedFood;

            feedback = $("#food-feedback");

        } else {

            if (!currentDrink) return;

            recipe = drinks[currentDrink].ingredients;

            selected = addedDrink;

            feedback = $("#drink-feedback");

        }


        // COMPARE INGREDIENTS REGARDLESS OF ORDER
        let correct = recipe.length === selected.length &&
            [...recipe].sort().join(",") ===
            [...selected].sort().join(",");


        // CORRECT RECIPE
        if (correct) {

            feedback
                .text("Correct! You made the recipe!")
                .removeClass("error")
                .addClass("success");

        } else {

            // INCORRECT RECIPE
            feedback
                .text("Incorrect recipe! Try again!")
                .removeClass("success")
                .addClass("error");

        }

    }


    // CHECK FOOD
    $("#check-food").click(function() {

        checkRecipe("food");

    });


    // CHECK DRINK
    $("#check-drink").click(function() {

        checkRecipe("drink");

    });


    // RESET FOOD
    $("#reset-food").click(function() {

        addedFood = [];

        if (currentFood) {

            updateTray("food");

        }

    });


    // RESET DRINK
    $("#reset-drink").click(function() {

        addedDrink = [];

        if (currentDrink) {

            updateTray("drink");

        }

    });


    // CHOOSE ANOTHER FOOD
    $("#back-to-food").click(function() {

        $("#food-workspace").hide();

        $("#food-options").show();

        currentFood = "";

        addedFood = [];

    });


    // CHOOSE ANOTHER DRINK
    $("#back-to-drinks").click(function() {

        $("#drink-workspace").hide();

        $("#drink-options").show();

        currentDrink = "";

        addedDrink = [];

    });

});