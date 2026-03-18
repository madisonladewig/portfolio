using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Assignment4
{
    internal class Weapon
    {
        //Below are fields of the class Weapon:
        private string _type = "None"; //Length between 2 and 25 (inclusive)
        private int _quality = 0; //Quality can be any integer value
        private double _cost = 0; //Round this value; must be >= 1
        private int _amountInInventory = 0; //Must be >= 0

        /// <summary>
        /// The default constructor for the Weapon class
        /// </summary>
        public Weapon()
        {
        }

        /// <summary>
        /// The greedy constructor for the Weapon class
        /// </summary>
        /// <param name="type">The weapon type (name)</param>
        /// <param name="quality">The quality of the weapon</param>
        /// <param name="cost">Thecost of the weapon</param>
        /// <param name="amountInInventory">The quantity of the weapon</param>
        //Greedy constructor:
        public Weapon(string type, int quality, double cost, int amountInInventory)
        {
            Type = type;
            Quality = quality;
            Cost = cost;
            AmountInInventory = amountInInventory;
        }

        /// <summary>
        /// Type property of the Weapon class
        /// </summary>
        public string Type //Name the property the same as the field
        {
            get { return _type; } //Will read the value in our field
            set { _type = value.Trim().ToUpper(); }
        }

        /// <summary>
        /// Quality property of the weapon class
        /// </summary>
        public int Quality //Name the property the same as the field
        {
            get { return _quality; }
            set { _quality = value; } //Check for ability to int.Parse elsewhere
        }

        /// <summary>
        /// Cost property of the weapon class
        /// </summary>
        public double Cost
        {
            get { return _cost; }
            set
            {
                if (value < 1)
                {
                    throw new ArgumentException("Cost must be at least $1!");
                }
                else if (value > 1000)
                {
                    Console.WriteLine("Price too high; nobody will buy that. Price set to $500.");
                    _cost = 500;
                }
                else
                {
                    _cost = Math.Round(value, 2);
                }
            }
        }

        /// <summary>
        /// Quantity property of the weapon class
        /// </summary>
        public int AmountInInventory
        {
            get { return _amountInInventory; }
            set
            {
                if (value < 0)
                {
                    throw new ArgumentException("Cost must be at least $1!");
                }
                else
                {
                    if (_amountInInventory > 999)
                    {
                        Console.WriteLine("We cannot hold more than 999 of your weapon in inventory. Amount in inventory set to 999. Please take your excess weapons elsewhere.");

                        _amountInInventory = 999;
                    }

                    _amountInInventory = value;
                }
            }
        }

        /// <summary>
        /// Rarity of each weapon of the Weapon class
        /// </summary>
        public string Rarity
        {
            get
            {
                string rarity;

                if (_quality < 1)
                {
                    rarity = "Poor";
                }
                else if (_quality < 20)
                {
                    rarity = "Common";
                }
                else if (_quality < 50)
                {
                    rarity = "Rare";
                }
                else if (_quality < 100)
                {
                    rarity = "Epic";
                }
                else
                {
                    rarity = "Legendary";
                }

                return rarity;
            }
        }

        /// <summary>
        /// Calculates the total value of all weapons of a single type in inventory
        /// </summary>
        public double ValueOfAllItems
        {
            get
            {
                double totalValue = 0;

                return totalValue = this.Cost * this.AmountInInventory; //this refers to the current instance of the class.
            }
        }

        /// <summary>
        /// Displays the information of the most recently added weapon
        /// </summary>
        /// <param name="weaponToAdd"></param>
        /// <returns></returns>
        public static string MenuOfCurrentWeapon(Weapon weaponToAdd)
        {
            return $"\n--- INVENTORY DETAILS ---\n" +
                "Type:".PadRight(21) + $"{weaponToAdd.Type}\n" +
                "Quality:".PadRight(21) + $"{weaponToAdd.Quality}\n" +
                "Cost Per Item:".PadRight(21) + $"{weaponToAdd.Cost}\n" +
                "Amount In Inventory:".PadRight(21) + $"{weaponToAdd.AmountInInventory}\n" +
                "Rarity:".PadRight(21) + $"{weaponToAdd.Rarity}\n" +
                "Value:".PadRight(21) + $"{weaponToAdd.ValueOfAllItems}";
        }
    }
}
