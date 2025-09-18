var ninja1 = {
    hp: 100,
    strength: 15,
    name: "Ninja1",
    attack: function() {
        var dmg = parseInt(Math.random() * (this.strength + 1));
        return dmg;
    },
    takeDamage: function(damage) {
        this.hp = this.hp - damage;
    },
    showHealth: function() {
        return this.name + " health: " + this.hp;
    }
};

var ninja2 = {
    hp: 150,
    strength: 10,
    name: "Ninja2", 
    attack: function() {
        var dmg = parseInt(Math.random() * (this.strength + 1));
        return dmg;
    },
    takeDamage: function(damage) {
        this.hp = this.hp - damage;
    },
    showHealth: function() {
        return this.name + " health: " + this.hp;
    }
};

function doAttack(attacker, defender, dmg) {
    defender.takeDamage(dmg);
    var msg = attacker.name + " attacks " + defender.name + " and does a damage of " + dmg + "!";
    console.log(msg);
    var health = attacker.showHealth() + ". " + defender.showHealth();
    console.log(health);
}

function addOutput(text) {
    console.log(text);
}

function fight() {
    ninja1.hp = 100;
    ninja2.hp = 150;

    var i = 1;
    while (i <= 10) {
        addOutput("===Round " + i + "===");
    var damage1 = ninja1.attack();
        doAttack(ninja1, ninja2, damage1);

    var damage2 = ninja2.attack();
        doAttack(ninja2, ninja1, damage2);

        addOutput("");
        i = i + 1;
    }
    var result;
    if (ninja1.hp > ninja2.hp) {
        result = "Ninja1 WINS!!!!!";
    } else if (ninja2.hp > ninja1.hp) {
        result = "Ninja2 WINS!!!!!";
    } else {
        result = "IT'S A TIE!!!!!";
    }

    addOutput(result);
}

fight();