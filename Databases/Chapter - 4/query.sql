/* Chapter - 10: Advanced Logic and Conditions */

/* Lesson 10: What to Learn Next */


/* Lesson 9: Section 3 Recap */


/* Lesson 8: CASE challenges */


/* Lesson 7: CASE in UPDATE */


/* Lesson 6: CASE in WHERE */


/* Lesson 5: CASE in SELECT */


/* Lesson 4: EXISTS */


/* Lesson 3: ALL */
/*
	Select brand, model, condition and price from cars
		where the price is less than all cars which are in average condition (3)
*/

/* 
SELECT brand, model, condition, price
    FROM cars
    WHERE price < ALL(
        SELECT price FROM cars
        WHERE condition = 3
    )
*/

/* 
'Settle a debate - Frankie thinks there aren't any cars we have older than a Ford, I'll bet there are'
*/
/*
	Select the brand, model and year from cars
	Where the year is before all cars with a brand of 'Ford'
	Order the results by year
*/
/* 
SELECT brand, model, year FROM cars
    WHERE year < ALL (
        SELECT year FROM cars 
        WHERE brand = 'Ford'
    )
ORDER BY year;
 */

-- "Hey, I wanna sell something more expensive than we have ever before..."
-- SELECT brand, model, year, price FROM cars
--     WHERE price > ALL (
--         SELECT price FROM cars 
--         WHERE sold IS TRUE
--     )
-- ORDER BY price;

/*
	Select the brand, model, city, and price from cars
		joined with dealerships where cars(dealership_id) matches dealerships(id)
	where the price is greater than the price of all sold cars
	order the results by city
*/
SELECT brand, model, city, price FROM cars C
    JOIN dealerships D ON C.dealership_id = D.id
    WHERE price > ALL (
        SELECT sold_price FROM sold_cars
    )
    ORDER BY city;
/* Lesson 2: ANY */
/*
    Select the brand, model and price from cars
    where the price is greater than the sold price
    of any car that was sold by Frankie Fender
    and the car has not been sold
*/

/* 
    SELECT
        brand,
        model,
        price
    FROM cars
        WHERE price > ANY ( 
            SELECT sold_price FROM sold_cars SC
            JOIN staff S ON SC.seller = S.id
            WHERE S.name = 'Frankie Fender'
        ) AND sold IS FALSE;
*/

/* 
    Help... I have a customer who wants to buy a Volkswagen 
    which is cheaper than any Ford...

	Select the brand, model and price where
		* the price is lower than any Ford
		* the brand is Volkswagen
*/
/* 
    SELECT 
        brand,
        model,
        price
    FROM cars 
        WHERE price < ANY (
            SELECT price FROM cars 
                WHERE brand = 'Ford'
        ) AND brand = 'Volkswagen';
*/

/* 
    "Has anyone sold a car worth more than another salesperson's total sales?"

	Select the name, and sold price
		from the staff table, joined with sold_cars
		on matches between staff(id) and sold_cars(seller)
	Where the seller has sold a car for a price greater than
		any sum of a salesperson's total sales
*/

/* 
    SELECT
        S.name AS seller_name,
        SC.sold_price
    FROM staff S 
        JOIN sold_cars SC ON S.id = SC.seller
        WHERE SC.sold_price > ANY (
            SELECT SUM(sold_price) FROM sold_cars
            GROUP BY seller
        );
 */

/* 
    Do we have any cars worth more than a dealership's sales?

	Select the brand, model and price from cars
	Where the price of the car is greater
		than the total sales of any dealership
*/

-- SELECT brand, model, price FROM cars 
--     WHERE price > ANY (
--         SELECT SUM(sold_price) FROM sold_cars SC
--         JOIN staff S ON SC.seller = S.id
--         GROUP BY S.dealership_id
--     )
--     ORDER BY price;