// let array = ["junk", "crew", "tools", "error", "fuel", "noise", 
//  "food", "broken panel", "water", "trash", "supplies", 
//  "oxygen", "spare parts", "debris", "lab equipment"]
// Simple Steps
// Copy items from "crew" to "trash" into a new array fixedStation using slice(). //Done
// Remove "junk" from the start using shift(). //Done
// Remove "error" using splice(). //Done
// Remove "noise" using splice().//
// Remove "broken panel" using splice().
// Remove "trash" from the end using pop().
// Make sure "crew" is at the start using unshift() if needed.
// Make sure "fuel" is after "tools" using splice() if needed.
// Add "supplies" and "oxygen" to the end using push().
// Keep "food", "water", "spare parts", "lab equipment" in order
let street = ["junk ", "crew ", "tools ", "error ", "fuel ", "noise ",
              "food ", "broken panel ", "water ", "trash ", "supplies ",
              "oxygen ", "spare parts ", "debris ", "lab equipment"]
let fixedstation = street.slice(1, 10)
fixedstation.splice(2, 1)
fixedstation.splice(3, 1)
fixedstation.splice(4, 1)
fixedstation.pop()
fixedstation.push("supplies", "oxygen")
fixedstation.push("spare parts", "lab equipment")
alert(fixedstation)

