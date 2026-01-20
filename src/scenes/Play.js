class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    create() {
        this.starfield = this.add.tileSprite(0, 0, 640, 480, 'starfield').setOrigin(0,0)
        this.add.rectangle(0, borderUIsize + borderPadding, game.config.width, borderUIsize * 2 , 0x00FF00).setOrigin(0,0)
        this.add.rectangle(0, 0, game.config.width, borderUIsize, 0xFFFFFF).setOrigin(0,0)
        this.add.rectangle(0, game.config.height - borderUIsize, game.config.width, borderUIsize, 0xFFFFFF).setOrigin(0,0)
        this.add.rectangle(0, 0, borderUIsize, game.config.height, 0xFFFFFF).setOrigin(0,0);
        this.add.rectangle(game.config.width - borderUIsize, 0, borderUIsize, game.config.height, 0xFFFFFF). setOrigin(0,0)
        this.p1Rocket = new Rocket(this, game.config.width/2, game.config.height - borderUIsize - borderPadding, 'rocket').setOrigin(0.5,0)
        keyFIRE = this.input.keyboard.addkey(Phaser.Input.Keyboard.KeyCode.F)
        keyRESET = this.input.keyboard.addkey(Phaser.Input.Keyboard.KeyCode.R)
        keyLEFT = this.input.keyboard.addkey(Phaser.Input.Keyboard.KeyCode.LEFT)
        keyRIGHT = this.input.keyboard.addkey(Phaser.Input.Keyboard.KeyCode.RIGHT)
    }


    update() {
        this.starfield.tilePositionX -= 4   
        this.p1Rocket.update()
    }
}