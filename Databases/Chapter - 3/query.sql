
/* Lesson 10: Joining Multiple Tables */

/*
	List:
		- the brand and model of cars
		- include the name of the seller,
		- the city they work in
		- the date of the sale
	
	Format the sold_date as DD-MM-YYYY using TO_CHAR()
	
	Use sold_cars as the left table and join other tables
		show sold_cars when we have no record of the seller
*/
/* SELECT
	C.brand,
	C.model,
	S.name AS seller_name,
	D.city,
	TO_CHAR(SC.sold_date, 'DD-MM-YYYY') AS date_of_sale
FROM sold_cars SC
	LEFT JOIN staff S ON SC.seller = S.id
	LEFT JOIN cars C ON SC.cars_id = C.id
	LEFT JOIN dealerships D ON C.dealership_id = D.id;  */

/*
	⚠️ This question is a bit of misleading.

	Select the name, role and city from sold_cars
	
	Join with the staff and dealerships tables
		use appropriate joins to show staff who have no dealership_id
		
	Include a where clause to find
		- null values in sold_cars
		- staff who have the role 'Salesperson'

IT SHOULD BE LIKE THIS: 

	Select the name, role and city from sold_cars
	
	Join with the staff and dealerships tables
		use appropriate joins to show staff who haven't made sale yet
		
	Include a where clause to find
		- null values in sold_cars
		- staff who have the role 'Salesperson'
*/
-- Answer of first one is:
/* SELECT 
	name, 
	role, 
	city 
FROM sold_cars SC
	FULL JOIN staff S ON SC.seller = S.id
	LEFT JOIN dealerships D ON D.id = S.dealership_id
	WHERE D.id IS NULL 
	AND SC.id IS NULL 
	AND S.role = 'Salesperson'; */

-- Answer to second one is:
/* 
SELECT
	name,
	role,
	city
FROM sold_cars SC
	FULL JOIN staff S ON SC.seller = S.id
	LEFT JOIN dealerships D ON S.dealership_id = D.id
	WHERE SC.id IS NULL 
	AND S.role = 'Salesperson'
 */

/*
	Show the city and state of dealerships
		with a count of the cars sold
		aliased as cars_sold
		
	Select from sold_cars
		join with the relevant tables
		
	Include dealerships which have no sold cars
	
	Order the count in descending order
		
	Hint: you may need to join using a table not included in our columns
*/
/*  */
SELECT
	city,
	state,
	COUNT(SC.id) AS cars_sold
FROM sold_cars SC 
	LEFT JOIN cars C ON C.id = SC.cars_id
	RIGHT JOIN dealerships D ON D.id = C.dealership_id
	GROUP BY city, state
	ORDER BY cars_sold DESC;
/* Lesson 9: Aggregates */
/*
	Select the city and average car price
	Round that car price to a whole number
	
	Only show dealerships which have cars
	
	Group by dealership city and state
*/
-- Solution 1:


/* SELECT 
	city,
	FLOOR(AVG(price)) AS avg_price
FROM 
	dealerships AS d
	LEFT JOIN cars AS c
	ON c.dealership_id = d.id

	GROUP BY city, state
	HAVING COUNT(c.id) > 0; 
*/

/* -- Solution 2:
SELECT 
	city,
	FLOOR(AVG(price)) AS avg_price
FROM 
	dealerships AS d
	INNER JOIN cars AS c
	ON c.dealership_id = d.id

	GROUP BY city, state
	HAVING COUNT(c.id) > 0;
*/

/*
	Select the name and role, alongside a total_sales:
		this is the sum of sales by a member of staff
	
	Use staff as your left table and sold_cars as your right table
	
	Include a where clause to select only staff with the role 'Salesperson'
	
	Group by staff name and role
	Order by the total_sales from high to low
*/

/* 
SELECT
	name, 	
	role,
	SUM(sold_price) AS total_sales
	FROM 
		staff AS S
		INNER JOIN sold_cars AS SC ON S.id = SC.seller
	WHERE
		role = 'Salesperson'
	GROUP BY name, role
	Order BY total_sales DESC;

*/

/*
	Select the city, state and
		count the total number of cars in each dealership
		alias the count as car_count
	
	Use cars as the left table, and dealerships as the right table
		choosing a join which will show every dealership
		
	Include a condition to count unsold cars
	
	Group by dealership city and state
	Order by the car_count
*/

/* SELECT 
	city, 
	state,
	COUNT(cars.id) AS car_count
	FROM 
	cars RIGHT JOIN dealerships 
	ON dealerships.id = dealership_id

	WHERE sold IS NOT TRUE
	GROUP BY city, state
	ORDER BY car_count; */

/* 


Table: sold_cars
┌──────────────────────┐
|		sold_cars      |
├───────────┬──────────┤
│ column    │ type     │
├───────────┼──────────┤
│ 'id'      │ 'serial' │
│ 'cars_id' │ 'int'    │
│ 'seller'  │ 'int'    │
│ 'date'    │ 'date'   │
│ 'price'   │ 'int'    │
└───────────┴──────────┘

Table: staff
┌─────────────────┬──────────┐
│ column          │ type     │
├─────────────────┼──────────┤
│ 'id'            │ 'serial' │
│ 'dealership_id' │ 'int'    │
│ 'name'          │ 'text'   │
│ 'role'          │ 'text'   │
└─────────────────┴──────────┘

Table: cars
┌─────────────────┬───────────┐
│ column          │ type      │
├─────────────────┼───────────┤
│ 'id'            │ 'serial'  │
│ 'dealership_id' │ 'int'     │
│ 'brand'         │ 'text'    │
│ 'model'         │ 'text'    │
│ 'year'          │ 'int'     │
│ 'price'         │ 'int'     │
│ 'color'         │ 'text'    │
│ 'condition'     │ 'int'     │
│ 'sold'          │ 'boolean' │
└─────────────────┴───────────┘

Table: dealerships
┌───────────────┬───────────┐
│ column        │ type      │
├───────────────┼───────────┤
│ 'id'          │ 'serial'  │
│ 'city'        │ 'text'    │
│ 'state'       │ 'varchar' │
│ 'established' │ 'date'    │
└───────────────┴───────────┘
*/

/* Lesson 8: Full join, inner join and drop */
-- SELECT * FROM staff

/* 

Show me all the on data on our staff and our dealerships */
/*
	Select name, role from staff and city, state from dealerships
	Join the staff table to dealerships using full join
		match the staff.dealership_id to dealerships.id
*/

-- SELECT name, role, city, state 
-- 	FROM staff S
-- 	FULL JOIN dealerships D  ON S.dealership_id = D.id;

/*
	Select name, role, sold_price from staff
	Inner join with sold_cars
		matching seller with staff.id	
*/
/* SELECT name, role, sold_price FROM staff S 
	INNER JOIN sold_cars SC ON SC.seller = S.id
	ORDER BY sold_price DESC; */

/*
	Use full join to show the name, role and sold_price
		from staff
	Full join with sold_cars
		matching seller with staff.id	
*/

/* SELECT name, role, sold_price FROM staff S
	FULL JOIN sold_cars SC ON SC.seller = S.id; */


-- SELECT * FROM staff;

/* Lesson 6: Left and Right Join */

/*
	Select the brand, model, price, sold, sold_price columns
		from sold_cars
	Left join with cars
		matching sold_cars.cars_id to cars.id
*/


/*
	Select the brand, model, price, sold, sold_price columns
		from sold_cars
	Right join with cars
		matching sold_cars.cars_id to cars.id
*/
-- SELECT brand, model, price sold, sold_price FROM sold_cars SC
-- 	RIGHT JOIN cars C ON SC.cars_id = C.id;

/*
	Select name, role, city, state
		From the staff table
	Left join with the dealerships table where the dealership_id in staff
			matches with the id in dealerships
*/


/*
	Select name, role, city, state
		From the staff table
	Right join with the dealerships table where the dealership_id in staff
			matches with the id in dealerships
*/



/* Lesson 5: Alter Table */
-- SELECT * FROM cars;

/* Lesson 4: Populating Tables */
-- SELECT * FROM dealerships
-- SELECT * FROM staff


/* Lesson 3: Creating Tables */
-- SELECT * FROM dealerships
-- SELECT * FROM staff 
-- SELECT * FROM sold_cars