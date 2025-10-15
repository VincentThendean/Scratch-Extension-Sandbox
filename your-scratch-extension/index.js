const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const TargetType = require('../../extension-support/target-type');

class Scratch3YourExtension {

    constructor (runtime) {
        // put any setup for your extension here
        import('syllable')
            .then((syllableModule) => {
            this.syllable = syllableModule.syllable;
            });
    }

    /**
     * Returns the metadata about your extension.
     */
    getInfo () {
        return {
            // unique ID for your extension
            id: 'yourScratchExtension',

            // name displayed in the Scratch UI
            name: 'Demo',

            // colours to use for your extension blocks
            color1: '#000099',
            color2: '#660066',

            // your Scratch blocks
            blocks: [
                {
                    // function where your code logic lives
                    opcode: 'myFirstBlock',

                    // type of block
                    blockType: BlockType.REPORTER,

                    // label to display on the block
                    text: 'Title for ISBN book [BOOK_NUMBER]',

                    // arguments used in the block
                    arguments: {
                    BOOK_NUMBER: {
                        defaultValue: 1718500564,

                        // type/shape of the parameter
                        type: ArgumentType.NUMBER
                    }
                    }
                },
                {
                    // function where your code logic lives
                    opcode: 'mySecondBlock',

                    // type of block
                    blockType: BlockType.REPORTER,

                    // label to display on the block
                    text: 'Syllables in [MY_TEXT]',

                    // arguments used in the block
                    arguments: {
                    MY_TEXT: {
                        defaultValue: 'Hello World',

                        // type/shape of the parameter
                        type: ArgumentType.STRING
                    }
                    }

                },
                {
                    // function where your code logic lives
                    opcode: 'myThirdBlock',

                    // type of block
                    blockType: BlockType.REPORTER,

                    // label to display on the block
                    text: 'Description of Wikipedia article: [WIKIPEDIA_TITLE]',

                    // arguments used in the block
                    arguments: {
                    WIKIPEDIA_TITLE: {
                        defaultValue: 'earth',

                        // type/shape of the parameter
                        type: ArgumentType.STRING
                    }
                    }

                }
            ]
        };
    }


    /**
     * implementation of the block with the opcode that matches this name
     *  this will be called when the block is used
     */
    myFirstBlock ({ BOOK_NUMBER }) {
        return fetch('https://openlibrary.org/isbn/' + BOOK_NUMBER + '.json')
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
                else {
                    return { title: 'Unknown' };
                }
            })
            .then((bookinfo) => {
                return bookinfo.title;
            });
    }

    mySecondBlock ({MY_TEXT}) {
        return this.syllable(MY_TEXT);
    }

    myThirdBlock ({WIKIPEDIA_TITLE}) {
        return fetch('https://en.wikipedia.org/w/rest.php/v1/search/page?q=' + WIKIPEDIA_TITLE + '&limit=1')
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
                else {
                    return {description: 'N/A'};
                }
            })
            .then((article_description) => {
                return article_description.pages[0].description;
            });
    }


}

module.exports = Scratch3YourExtension;
