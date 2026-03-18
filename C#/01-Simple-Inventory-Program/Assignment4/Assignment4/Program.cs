//Author: Madison Ladewig
//Date Last Edited: April 23, 2025
//Purpose: Create an inventory of weapons that the user can edit, add to, and remove from; the user can also derive information from this inventory program, including a list of all inventoried weapons, the rarity of all weapons in inventory, and the average cost of all inventoried items.
//For: CPSC1012, Winter 2025, Assignment 4, Dana Marsh

using System.ComponentModel.DataAnnotations;
using System.Runtime.CompilerServices;
using System.Security.Cryptography.X509Certificates;

namespace Assignment4
{
    internal class Program
    {
        /// <summary>
        /// Main method of the program; it begins by loading inventory from a pre-made file. The user is then automatically prompted to add a weapon to the inventory.
        /// </summary>
        /// <param name="args"></param>
        static void Main(string[] args)
        {
            int userInt = 0;
            double userDouble = 0;
            char userAnswer = 'x';
            Weapon weaponToAdd;
            double averageCost = 0;

            //Creating a list of inventoried weapons from the Weapons class:
            List<Weapon> weaponsInventoried = new List<Weapon>();

            Console.WriteLine("Hello there! I do invetory.");

            if (LoadFromFile(weaponsInventoried))
            {
                Console.WriteLine($"There are {weaponsInventoried.Count} different types of weapon in stock.");
            }
            else
            {
                Console.WriteLine("Something went wrong reading the file. No weapons are in stock.");
            }

            //Adding the first weapon to inventory:
            Console.WriteLine("What kind of weapon are you adding to our inventory today?");
            AddWeapon(weaponsInventoried);

            do
            {
                Console.WriteLine("\nHere's what we can help you with:");
                DisplayMainMenu();
                userAnswer = UseMainUserAnswer("What would you like to do? ");

                switch (userAnswer)
                {
                    case 'C':
                        averageCost = AverageCost(weaponsInventoried);
                        Console.WriteLine($"The average cost of all weapons in inventory is ${averageCost:.00}");
                        break;
                    case 'R':
                        ViewRarity(weaponsInventoried);
                        break;
                    case 'A':
                        ViewAllWeapons(weaponsInventoried);
                        break;
                    case 'S':
                        AccessSubMenu(weaponsInventoried);
                        break;
                    case 'Q':
                        break;
                }
            } while (userAnswer != 'Q');

            Console.WriteLine("Thank you for stopping by! Inventory will be updated now.");
            SaveToFile(weaponsInventoried);
        }

        //MENU METHODS:

        /// <summary>
        /// Displays the main menu to the user
        /// </summary>
        public static void DisplayMainMenu()
        {
            Console.WriteLine("     [C] View average cost of all weapons in inventory\n" +
                "     [R] View the rarity of items in inventory\n" +
                "     [A] View all weapon details\n" +
                "     [S] View sub menu\n" +
                "     [Q] Quit");
        }

        /// <summary>
        /// Calculates the average cost based on (total cost per each weapon)/(number of weapons of each type) 
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <returns>The average cost of all weapons in inventory</returns>
        public static double AverageCost(List<Weapon> weaponsInventoried)
        {
            double totalCost = 0;
            int totalNumberOfWeapons = 0;
            double averageCost = 0;

            for (int i = 0; i < weaponsInventoried.Count; i++)
            {
                totalCost += weaponsInventoried[i].ValueOfAllItems;
            }

            for (int i = 0; i < weaponsInventoried.Count; i++)
            {
                totalNumberOfWeapons += weaponsInventoried[i].AmountInInventory;
            }

            averageCost = totalCost / totalNumberOfWeapons;

            return averageCost;
        }

        /// <summary>
        /// Provides the user with the list of each weapon type and its corresponding rarity
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        public static void ViewRarity(List<Weapon> weaponsInventoried)
        {
            Console.WriteLine("\nHere are the weapons in inventory and their corresponding rarity:");
            Console.WriteLine("Type".PadRight(26) + "Rarity".PadRight(10));
            for (int i = 0; i < weaponsInventoried.Count; i++)
            {
                Console.WriteLine(weaponsInventoried[i].Type.PadRight(26) + weaponsInventoried[i].Rarity.PadRight(10));
            }
        }

        /// <summary>
        /// Allows the user to see a list of all weapons in inventory, along with each weapon's characteristics
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        public static void ViewAllWeapons(List<Weapon> weaponsInventoried)
        {
            Console.WriteLine("\nHere are all current weapons in inventory:");
            Console.WriteLine("Type".PadRight(26) + "Quality".PadRight(8) + "Cost/Item".PadRight(10) + "Quantity".PadRight(9) + "Rarity".PadRight(10) + "Total Value".PadRight(12));

            for (int i = 0; i < weaponsInventoried.Count; i++)
            {
                if (weaponsInventoried[i].Quality >= 0)
                {
                    Console.WriteLine($"{weaponsInventoried[i].Type.PadRight(26)} {weaponsInventoried[i].Quality:000}    {weaponsInventoried[i].Cost:000.00}    {weaponsInventoried[i].AmountInInventory:000}      {weaponsInventoried[i].Rarity.PadRight(10)}  {weaponsInventoried[i].ValueOfAllItems:000000.00}");
                }
                else
                {
                    Console.WriteLine($"{weaponsInventoried[i].Type.PadRight(26)}{weaponsInventoried[i].Quality:000}    {weaponsInventoried[i].Cost:000.00}    {weaponsInventoried[i].AmountInInventory:000}      {weaponsInventoried[i].Rarity.PadRight(10)}  {weaponsInventoried[i].ValueOfAllItems:000000.00}");
                }
            }
        }

        /// <summary>
        /// Displays the sub menu and options to the user
        /// </summary>
        public static void DisplaySubMenu()
        {
            Console.WriteLine("    [A] Add a weapon to inventory\n" +
                "    [E] Edit a weapon in inventory\n" +
                "    [R] Remove a weapon from inventory\n" +
                "    [Q] Quit the sub menu");
        }

        /// <summary>
        /// Calls the DisplaySubMenu method to display options to the user, from which user can then choose and option.
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the L/param>
        public static void AccessSubMenu(List<Weapon> weaponsInventoried)
        {
            char userAnswer = 'x';
            Weapon weaponToAdd;

            do
            {
                Console.WriteLine("\nHere's what we can help you with:");
                DisplaySubMenu();
                userAnswer = UseSubUserAnswer("What would you like to do? ");

                switch (userAnswer)
                {
                    case 'A':
                        weaponToAdd = AddWeapon(weaponsInventoried);
                        break;
                    case 'E':
                        EditWeapon(weaponsInventoried);
                        break;
                    case 'R':
                        RemoveWeapon(weaponsInventoried);
                        break;
                    case 'Q':
                        break;
                }
            } while (userAnswer != 'Q');
        }

        /// <summary>
        /// Upon running the program, asks the user to add a new weapon with a type, quality, cost, and quantity; adds this new weapon to the List of weapons.
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <returns>Returns the list of weapons, newly updated with the weapon provided by the user</returns>
        public static Weapon AddWeapon(List<Weapon> weaponsInventoried)
        {
            Weapon weaponToAdd = new Weapon();
            string userAnswer;
            bool isDuplicate = true;
            bool isValid = false;

            while (isValid == false)
            {
                try
                {
                    do
                    {
                        userAnswer = ValidateString("Weapon type: ");

                        isDuplicate = CheckDuplicate(weaponsInventoried, userAnswer);

                    } while (isDuplicate == true);

                    isValid = true;
                    weaponToAdd.Type = userAnswer; //Passing the weapon name into Type as a parameter

                    weaponsInventoried.Add(weaponToAdd); //Adding weaponToAdd to the list

                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(ex.Message);
                    Console.ResetColor();
                }
            }

            //Add the weapon quality:
            int quality = ValidateInt("Weapon quality: ");
            weaponToAdd.Quality = quality;

            do
            {
                try
                {
                    double cost = ValidateDouble("Weapon cost: ");
                    weaponToAdd.Cost = cost;
                    isValid = true;
                }
                catch (Exception ex)
                {
                    isValid = false;
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(ex.Message);
                    Console.ResetColor();
                }

            } while (isValid == false);

            do
            {
                try
                {
                    int quantity = ValidateQuantity("Quantity of weapon: "); //FIX THIS
                    weaponToAdd.AmountInInventory = quantity;
                    isValid = true;
                }
                catch (Exception ex)
                {
                    isValid = false;
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(ex.Message);
                    Console.ResetColor();
                }
            } while (isValid == false);

            double totalCost = weaponToAdd.ValueOfAllItems;

            return weaponToAdd;
        }

        /// <summary>
        /// When called, allows the user to remove a weapon and its corresponding characteristics from the inventory
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        public static void RemoveWeapon(List<Weapon> weaponsInventoried)
        {
            string userChoice;
            bool isValid = false;
            int typeNumber = 0;

            do
            {
                ViewAllWeapons(weaponsInventoried);

                Console.Write("Please choose the weapon type you would like to remove from the inventory: ");

                try
                {
                    userChoice = Console.ReadLine().Trim().ToUpper();

                    for (int i = 0; i < weaponsInventoried.Count; i++)
                    {
                        if (weaponsInventoried[i].Type == userChoice)
                        {
                            typeNumber = i;
                            isValid = true;
                        }
                    }
                }
                catch
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("That weapon does not exist in the inventory. Please try again, ensuring you spell the type of the weapon correctly.");
                    Console.ResetColor();
                }

                Console.WriteLine("The weapon " + weaponsInventoried[typeNumber].Type + " has been removed from inventory.");
                weaponsInventoried.RemoveAt(typeNumber);


            } while (isValid == false);
        }
        /// <summary>
        /// Allows the user to choose what characteristics of a weapon they want to edit adn rhen provide the new data for that characteristic 
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        public static void EditWeapon(List<Weapon> weaponsInventoried)
        {
            bool validInput = false;
            string userType = "None";
            char userAnswer = 'x';
            int weaponListIndex = 0;

            ViewAllWeapons(weaponsInventoried);

            do
            {
                Console.Write("Which weapon would you like to edit? Please provide the type: ");
                userType = Console.ReadLine().Trim().ToUpper();


                for (int i = 0; i < weaponsInventoried.Count; i++)
                {
                    if (userType == weaponsInventoried[i].Type)
                    {
                        validInput = true;
                    }
                }

                if (!validInput)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("That weapon does not exist in the inventory. Please try again, ensuring you spell the type of the weapon correctly.");
                    Console.ResetColor();
                }

            } while (validInput == false);

            weaponListIndex = FindingWeaponIndex(weaponsInventoried, userType);

            Console.Write("Here are your options:\n" +
                "    [T]ype\n" +
                "    [Q]uality\n" +
                "    [C]ost per item\n" +
                "    [A]mount in inventory\n" +
                "    [R]eturn to previous menu\n" +
                "What would you like to edit? ");

            do
            {
                try
                {
                    userAnswer = char.Parse(Console.ReadLine());
                    userAnswer = char.ToUpper(userAnswer);
                    validInput = true;

                    if (userAnswer != 'T' && userAnswer != 'Q' && userAnswer != 'C' && userAnswer != 'A' && userAnswer != 'R')
                    {
                        Console.Write("I can't help you with that. Please provide a valid action. ");
                        validInput = false;
                    }
                }
                catch
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.Write("Please be sure your answer is a single character, 'T', 'Q', 'C' 'A', or 'R'.");
                    Console.ResetColor();
                    validInput = false;
                }

            } while (validInput == false);

            switch (userAnswer)
            {
                case 'T':
                    weaponsInventoried[weaponListIndex].Type = ChangeWeaponType(weaponsInventoried, weaponListIndex);
                    break;
                case 'Q':
                    weaponListIndex = FindingWeaponIndex(weaponsInventoried, userType);
                    weaponsInventoried[weaponListIndex].Quality = ChangeWeaponQuality(weaponsInventoried);
                    break;
                case 'C':
                    weaponListIndex = FindingWeaponIndex(weaponsInventoried, userType);
                    weaponsInventoried[weaponListIndex].Cost = ChangeWeaponCost(weaponsInventoried);
                    break;
                case 'A':
                    weaponListIndex = FindingWeaponIndex(weaponsInventoried, userType);
                    weaponsInventoried[weaponListIndex].AmountInInventory = ChangeWeaponQuantity(weaponsInventoried);
                    break;
                case 'R':
                    break;
            }
        }

        //EDITABLE CHARACTERISTICS METHODS

        /// <summary>
        /// Allows the user to change the type of an already-inventoried weapon.
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <param name="weaponListIndex">The index of the user-selected weapon</param>
        /// <returns>The new type of the user-selected weapon</returns>
        public static string ChangeWeaponType(List<Weapon> weaponsInventoried, int weaponListIndex)
        {
            string newTypeName = "None";
            bool validInput = false;

            do
            {
                try
                {
                    newTypeName = ValidateString("What is the new name of your weapon? ");
                    validInput = true;
                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(ex.Message);
                    Console.ResetColor();
                    validInput = false;
                }

            } while (validInput == false);

            return newTypeName;

        }

        /// <summary>
        /// Allows the user to change the quality of their selected weapon
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <returns>The new quality of the user's selected weapon</returns>
        public static int ChangeWeaponQuality(List<Weapon> weaponsInventoried)
        {
            int newQuality = 0;

            newQuality = ValidateInt("What is the new quality of your weapon? ");

            return newQuality;
        }

        /// <summary>
        /// Allows the user to change the cost of a chosen weapon
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <returns>The new cost of the weapon</returns>
        public static double ChangeWeaponCost(List<Weapon> weaponsInventoried)
        {
            double newCost = 0;
            bool validInput = false;
            Weapon temporaryWeapon = new Weapon();

            do
            {
                try
                {
                    newCost = ValidateDouble("What is the new cost of your weapon? ");
                    temporaryWeapon.Cost = newCost;
                    validInput = true;
                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(ex.Message);
                    Console.ResetColor();
                }

            } while (validInput == false);

            return newCost;
        }

        /// <summary>
        /// Allows the user to change the quantity of their selected weapon
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <returns>The new quantity of their selected weapon</returns>
        public static int ChangeWeaponQuantity(List<Weapon> weaponsInventoried)
        {
            int newQuantity = 0;
            bool validInput = false;
            do
            {
                try
                {
                    newQuantity = ValidateQuantity("What is the new quantity of your weapon? ");
                    validInput = true;
                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(ex.Message);
                    Console.ResetColor();
                }
            } while (validInput == false);

            return newQuantity;

        }

        //FILE METHODS

        /// <summary>
        /// Automatically loads the inventory of weapons from a pre-made file
        /// </summary>
        /// <param name="weaponsFromFile"></param>
        /// <returns>Returns whether any weapons were loaded from the file or not</returns>
        public static bool LoadFromFile(List<Weapon> weaponsFromFile)
        {
            const string FILENAME = "weapons-list.csv";
            bool isLoaded = false;

            try
            {
                //Create the StreamReader object to read in from a file:
                using (StreamReader reader = new StreamReader($"../../../{FILENAME}"))
                {
                    reader.ReadLine(); //Read the header ONLY

                    while (reader.EndOfStream == false)
                    {
                        string line = reader.ReadLine(); //Read each line.
                        string[] parts = line.Split(','); //Separate by comma.

                        string type = parts[0];
                        int quality = int.Parse(parts[1]);
                        double cost = double.Parse(parts[2]);
                        int numberOfWeapons = int.Parse(parts[3]);

                        //Making each line a new Weapon object.
                        //The object is then stored in the list of all weapons.
                        weaponsFromFile.Add(new Weapon(type, quality, cost, numberOfWeapons));
                    }
                }

                isLoaded = true;
            }
            catch
            {
                isLoaded = false;
            }

            return isLoaded;
        }

        /// <summary>
        /// Saves newly inventoried weapons to the same file from which the inventory was originally loaded.
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        static void SaveToFile(List<Weapon> weaponsInventoried)
        {
            string fileName = "weapons-list.csv";

            try
            {
                StreamWriter writer = new StreamWriter($"../../../{fileName}");

                writer.WriteLine("Type,Quality,Cost Per Item,Quantity,Rarity,Value");

                for (int i = 0; i < weaponsInventoried.Count; i++)
                {
                    writer.WriteLine($"{weaponsInventoried[i].Type},{weaponsInventoried[i].Quality},{weaponsInventoried[i].Cost},{weaponsInventoried[i].AmountInInventory},{weaponsInventoried[i].Rarity},{weaponsInventoried[i].ValueOfAllItems}");
                }

                writer.Close();
                Console.WriteLine("Weapon inventory successfully documented.");
            }
            catch
            {
                Console.WriteLine("Could not document new inventory. Please make sure the file is closed and try again.");
            }
        }

        //VALIDATION AND SELECTION METHODS

        /// <summary>
        /// Validates the user's selection for their main menu choice
        /// </summary>
        /// <param name="question">List of weapons inventoried in the List</param>
        /// <returns>The user's choice as a capitalized char data type</returns>
        public static char UseMainUserAnswer(string question)
        {
            char userAnswer = 'x';
            bool validInput = false;

            do
            {
                try
                {
                    Console.Write(question);
                    userAnswer = char.Parse(Console.ReadLine());
                    userAnswer = char.ToUpper(userAnswer); //Convert my char to uppercase to simplify switch statement
                    validInput = true;

                    if (userAnswer != 'A' && userAnswer != 'R' && userAnswer != 'C' && userAnswer != 'S' && userAnswer != 'Q')
                    {
                        Console.WriteLine("Invalid choice. Please choose 'C', 'R', 'A', 'S' or 'Q'.");
                        validInput = false;
                    }
                }
                catch
                {
                    Console.WriteLine("I didn't catch that. Please enter 'C', 'R', 'A', or 'Q' only.");
                    validInput = false;
                }

            } while (validInput == false);

            return userAnswer;
        }

        /// <summary>
        /// Validates the user's sub-menu choice
        /// </summary>
        /// <param name="question">List of weapons inventoried in the List</param>
        /// <returns>The user's sub-menu choice as a capitalized char data type</returns>
        public static char UseSubUserAnswer(string question)
        {
            char userAnswer = 'x';
            bool validInput = false;

            do
            {
                try
                {
                    Console.Write(question);
                    userAnswer = char.Parse(Console.ReadLine());
                    userAnswer = char.ToUpper(userAnswer); //Convert my char to uppercase to simplify switch statement
                    validInput = true;

                    if (userAnswer != 'A' && userAnswer != 'R' && userAnswer != 'E' && userAnswer != 'Q')
                    {
                        Console.WriteLine("Invalid choice. Please choose 'A', 'R', 'E' or 'Q'.");
                        validInput = false;
                    }
                }
                catch
                {
                    Console.WriteLine("I didn't catch that. Please enter 'A', 'R', 'E', or 'Q' only.");
                    validInput = false;
                }

            } while (validInput == false);

            return userAnswer;
        }

        /// <summary>
        /// Validates the user's weapon type as a string data type
        /// </summary>
        /// <param name="question">The statement requesting the user to provide the weapon type</param>
        /// <returns>The user's weapon type post-validation as a fully capitalized string without any leading spaces</returns>
        /// <exception cref="Exception"></exception>
        public static string ValidateString(string question)
        {
            string userAnswer;
            string validString;

            Console.Write(question);
            userAnswer = Console.ReadLine();

            if (userAnswer.Trim().Length < 2 || userAnswer.Trim().Length > 25)
            {
                throw new Exception("Invalid weapon type. Type must be between 2 and 25 characters.");
            }
            else
            {
                return validString = userAnswer.Trim().ToUpper();
            }

        }

        /// <summary>
        /// Validates the user's provided weapon quality and ensures that it does not exceed 999
        /// </summary>
        /// <param name="question">The statement requesting the user to provide the weapon quality</param>
        /// <returns>The weapon quality as a verified int data type</returns>
        public static int ValidateInt(string question)
        {
            int userAnswer = 0;
            bool validInput = false;

            do
            {
                Console.Write(question);

                try
                {
                    userAnswer = int.Parse(Console.ReadLine());
                    validInput = true;
                }
                catch
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("Quality must be a positive or neagtive whole number. Try again.");
                    Console.ResetColor();
                    validInput = false;
                }

            } while (validInput == false);

            if (userAnswer > 999)
            {
                Console.WriteLine("Weapon quality cannot exceed 999. Weapon quality set to 999.");
                userAnswer = 999;
            }

            return userAnswer;
        }

        /// <summary>
        /// Validates the user's provided weapon quantity
        /// </summary>
        /// <param name="question">Statement requesting the user to provide the weapon quantity</param>
        /// <returns>The weapon quantity as a verified positive integer</returns>
        public static int ValidateQuantity(string question)
        {
            int userAnswer = 0;
            bool validInput = false;

            do
            {
                Console.Write(question);

                try
                {
                    userAnswer = int.Parse(Console.ReadLine());
                    validInput = true;

                    if (userAnswer < 1)
                    {
                        Console.ForegroundColor = ConsoleColor.Red;
                        Console.WriteLine("You cannot store less than 1 of a weapon in inventory.");
                        Console.ResetColor();
                        validInput = false;
                    }
                }
                catch
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("Quantity must be a positive whole number. Try again.");
                    Console.ResetColor();
                    validInput = false;
                }

            } while (validInput == false);

            if (userAnswer > 999)
            {
                Console.WriteLine("Weapon quality cannot exceed 999. Weapon quality set to 999.");
                userAnswer = 999;
            }

            return userAnswer;
        }

        /// <summary>
        /// Validates the user's cost as a positive double data type
        /// </summary>
        /// <param name="question">The statement posed to the user to request the cost of the weapon</param>
        /// <returns>The verified cost as a double data type</returns>
        public static double ValidateDouble(string question)
        {
            Console.Write(question);

            double userAnswer = 0;
            bool validAnswer = false;

            do
            {
                try
                {
                    userAnswer = double.Parse(Console.ReadLine());
                    validAnswer = true;

                    if (userAnswer > 999.99)
                    {
                        Console.WriteLine("Cost cannot exceed $999.99. Cost has been set to $999.99.");
                        userAnswer = 999.99;
                    }
                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.Write("Cost must be a number. ");
                    Console.ResetColor();
                }
            } while (validAnswer = false);

            return userAnswer;

        }

        /// <summary>
        /// Checks to see if a newly added weapon already exists in inventory; if so, it will not be added to inventory
        /// </summary>
        /// <param name="allWeapons">List of inventoried weapons in List</param>
        /// <param name="userAnswer">The user-provided weapon type</param>
        /// <returns>Whether the user-provided weapon type is valid (does not exist in inventory already) or not (does already exist in inventory)</returns>
        public static bool CheckDuplicate(List<Weapon> allWeapons, string userAnswer)
        {
            bool isDuplicate = false;

            for (int i = 0; i < allWeapons.Count; i++) //.Count will go through the list Weapon
            {
                if (allWeapons[i].Type == userAnswer.Trim().ToUpper())
                {
                    Console.WriteLine("There is already a weapon with that name in our inventory. Please try again.");
                    return isDuplicate = true;
                }
            }

            return isDuplicate;
        }

        /// <summary>
        /// Finds the index of the user's chosen weapon
        /// </summary>
        /// <param name="weaponsInventoried">List of weapons inventoried in the List</param>
        /// <param name="userType">The weapon type about which the user is editing info</param>
        /// <returns>The index of the weapon the user wishes to edit</returns>
        public static int FindingWeaponIndex(List<Weapon> weaponsInventoried, string userType)
        {
            int weaponListIndex = 0;


            for (int i = 0; i < weaponsInventoried.Count; i++)
            {
                if (weaponsInventoried[i].Type == userType)
                {
                    return weaponListIndex = i;
                }
            }

            return -1;
        }
    }
}