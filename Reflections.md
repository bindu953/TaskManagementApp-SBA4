# Task Management App - Reflection

## 1. What challenges did you face during this project?

One of the main challenges I faced was displaying tasks dynamically and creating a status dropdown for each task. I also found it challenging to update the correct task when filtering by category or status. Another challenge was checking task deadlines and automatically changing incomplete tasks to Overdue. Understanding how local storage works was also new to me.

## 2. How did you approach solving these challenges?

I completed the project step by step, starting with HTML and CSS, followed by JavaScript functionality. I used arrays and objects to store task information and DOM manipulation to display tasks. I created separate functions for updating statuses, filtering tasks, and checking deadlines. I used the `filter()` method to display matching tasks and `setInterval()` to check overdue tasks automatically every minute. I also used `JSON.stringify()` and `JSON.parse()` to save and restore tasks using local storage.

## 3. What would you improve if given more time?

If I had more time, I would add options to edit and delete tasks. I would also include task priorities, a search feature, and improve the overall design to make the application more user-friendly.