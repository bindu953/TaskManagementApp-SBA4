const taskList = document.getElementById("task-list")
const itemInputTaskName = document.getElementById("item-inputtask")
const itemInputCategory = document.getElementById("item-inputcategory")
const itemInputDeadline = document.getElementById("item-deadline")
const itemInputStatus = document.getElementById("item-inputstatus")
const addToListBtn = document.getElementById("addTask-btn")
const filterCategory = document.getElementById("filter-category");
const filterStatus = document.getElementById("filter-status");

// Empty array to store task objects
let tasksArray = []

function displayTasks(tasksToDisplay = tasksArray) {

    // Clear the existing task list
    taskList.innerHTML = "";

    // Display a message if there are no tasks
    if (tasksToDisplay.length === 0) {

        const message = document.createElement("li");

        message.textContent = "No tasks found.";

        message.classList.add("empty-message");

        taskList.appendChild(message);

        return;
    }

    // Loop through the array passed as a parameter
    tasksToDisplay.forEach((task) => {

        // Find the original index in tasksArray
        const index = tasksArray.indexOf(task);

        // Create a new list item
        const li = document.createElement("li");

        // Add task information to the list item
        li.textContent =
            `Task: ${task.TaskName} |
             Category: ${task.Category} |
             Deadline: ${task.Deadline} |
             Update Status: `;

        // Create a status dropdown
        const statusDropdown = document.createElement("select");

        // Option 1: In Progress
        const inProgressOption = document.createElement("option");

        inProgressOption.value = "In Progress";
        inProgressOption.textContent = "In Progress";

        // Option 2: Completed
        const completedOption = document.createElement("option");

        completedOption.value = "Completed";
        completedOption.textContent = "Completed";

        // Add options to dropdown
        statusDropdown.appendChild(inProgressOption);
        statusDropdown.appendChild(completedOption);

        // Show Overdue for overdue tasks
        if (task.Status === "Overdue") {

            const overdueOption = document.createElement("option");

            overdueOption.value = "Overdue";
            overdueOption.textContent = "Overdue";

            // Users cannot manually select Overdue
            overdueOption.disabled = true;

            statusDropdown.appendChild(overdueOption);

        }

        // Set dropdown to current task status
        statusDropdown.value = task.Status;

        // Listen for dropdown changes
        statusDropdown.addEventListener("change", () => {

            updateTaskStatus(index, statusDropdown.value);

        });

        // Add dropdown to the list item
        li.appendChild(statusDropdown);

        // Add list item to task list
        taskList.appendChild(li);

    });

}


// Function to check overdue tasks
function checkOverdueTasks() {

    // Get today's date
    const today = new Date();

    // Convert today's date to YYYY-MM-DD format
    const currentDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    // Loop through each task in the array
    tasksArray.forEach((task) => {

        // Check only tasks that are not completed
        if (task.Status !== "Completed") {

            // Check if deadline has passed
            if (task.Deadline < currentDate) {

                task.Status = "Overdue";

            } else {

                task.Status = "In Progress";

            }
        }

    });

}

function updateTaskStatus(index, newStatus) {


    tasksArray[index].Status = newStatus;

    checkOverdueTasks();

    console.log("Updated Tasks:", tasksArray);

    // Save updated tasks
    saveTasks();

    // Apply filters again
    filterTasks();

}

// Add task button click event
addToListBtn.addEventListener("click", () => {

    // Get input values
    const inputTaskName = itemInputTaskName.value.trim();
    const inputCategory = itemInputCategory.value.trim();
    const inputDeadline = itemInputDeadline.value.trim();
    const inputStatus = itemInputStatus.value.trim();

    // Check for empty fields
    if (
        inputTaskName === "" ||
        inputCategory === "" ||
        inputDeadline === "" ||
        inputStatus === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    // Create an object for the new task
    let objInputTask = {

        TaskName: inputTaskName,
        Category: inputCategory,
        Deadline: inputDeadline,
        Status: inputStatus

    };

    // Add the task object to the array
    tasksArray.push(objInputTask)

    // Display the array in the console
    console.log("Task added successfully:", objInputTask);
    console.log("Current Task List:", tasksArray);

    // Save updated tasks to local storage
    saveTasks();

    // Update category options
    updateCategoryFilter();

    // Apply current filters and display matching tasks
    filterTasks();

    // Clear input fields
    itemInputTaskName.value = "";
    itemInputCategory.value = "";
    itemInputDeadline.value = "";

    // Reset status dropdown
    itemInputStatus.value = "In Progress";

    itemInputTaskName.focus();

})

// Function to filter tasks by category and status
function filterTasks() {

    // Get selected filter values
    const selectedCategory = filterCategory.value;
    const selectedStatus = filterStatus.value;

    // Filter tasks based on selected values
    const filteredTasks = tasksArray.filter((task) => {

        const categoryMatches =
            selectedCategory === "All" ||
            task.Category === selectedCategory;

        const statusMatches =
            selectedStatus === "All" ||
            task.Status === selectedStatus;

        return categoryMatches && statusMatches;

    });

    // Pass filtered array to displayTasks()
    displayTasks(filteredTasks);

}

// Function to update category dropdown
function updateCategoryFilter() {

    // Store selected category
    const selectedCategory = filterCategory.value;

    // Clear existing dropdown options
    filterCategory.innerHTML = "";

    // Add All Categories option
    const allOption = document.createElement("option");

    allOption.value = "All";
    allOption.textContent = "All Categories";

    filterCategory.appendChild(allOption);

    // Store unique categories
    let categories = [];

    tasksArray.forEach((task) => {

        if (!categories.includes(task.Category)) {

            categories.push(task.Category);

        }

    });

    // Add each category to dropdown
    categories.forEach((category) => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        filterCategory.appendChild(option);

    });

    // Restore selection if it still exists
    if (categories.includes(selectedCategory)) {

        filterCategory.value = selectedCategory;

    } else {

        filterCategory.value = "All";

    }

}

//Update displayed tasks when category filter changes
filterCategory.addEventListener("change", () => {

    filterTasks();

});

// Update displayed tasks when status filter changes
filterStatus.addEventListener("change", () => {

    filterTasks();

});

// Function to save tasks in local storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasksArray));

}

// Function to load tasks from local storage
function loadTasks() {

    // Retrieve saved tasks
    const savedTasks = localStorage.getItem("tasks");

    // Check if saved tasks exist
    if (savedTasks !== null) {

        try {

            // Convert JSON string back into an array
            const parsedTasks = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {

                tasksArray = parsedTasks;

            }

        } catch (error) {

            console.error("Error loading tasks:", error);

        }

    }

}

// Load saved tasks when page opens
loadTasks();

// Check overdue tasks
checkOverdueTasks();

// Save any overdue status changes
saveTasks();

// Update category dropdown
updateCategoryFilter();

// Display saved tasks
filterTasks();

// Automatically check overdue tasks every minute
setInterval(() => {

    // Check if any tasks are overdue
    checkOverdueTasks();

    // Save the updated task statuses
    saveTasks();

    // Refresh the displayed task list
    filterTasks();

}, 60000);

