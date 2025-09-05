const gameBoard = (function() {

    let row1 = [' ','|',' ','|',' '];
    let row2 = [' ','|',' ','|',' '];
    let row3 = [' ','|',' ','|',' '];

    let horizontalRows = () => {
        return [row1.filter(item => item !== '|'), row2.filter(item => item !== '|'), row3.filter(item => item !== '|')];
    };

    let verticalRows = () => {
        let startingRows = horizontalRows();
        let endingRows = [];
        for (i = 0; i < 3; i++) {
            let currentArray = [];
            startingRows.forEach((element) => {
                element.forEach((element, index) => {
                    if (index === i) {
                        currentArray.push(element)
                    };
                });
            })
            endingRows.push(currentArray);
        }
        return endingRows;
    };

    let diaganolRows = () => {
        return [[row1[0], row2[2], row3[4]], [row1[4], row2[2], row3[0]]]
    };



    const updateBoard = (input, playerComponent) => {

        const boardSpaceKey = {
            1: () => {row1[0] = playerComponent},
            2: () => {row1[2] = playerComponent},
            3: () => {row1[4] = playerComponent},
            4: () => {row2[0] = playerComponent},
            5: () => {row2[2] = playerComponent},
            6: () => {row2[4] = playerComponent},
            7: () => {row3[0] = playerComponent},
            8: () => {row3[2] = playerComponent},
            9: () => {row3[4] = playerComponent}
        };
        
        boardSpaceKey[input]();
        contentDisplay.updateBrowserDisplay();
    };

    const displayGameBoard = () => {
        let boardDisplay =
        `${row1.join('')}\n${row2.join('')}\n${row3.join('')}`;
        
        return boardDisplay;
    };

    return {horizontalRows, verticalRows, diaganolRows, updateBoard, displayGameBoard};
})();


const gameFlow = (function() {

    const gameOver = () => {
        const horizontal = gameBoard.horizontalRows();
        const vertical =  gameBoard.verticalRows();
        const diaganol = gameBoard.diaganolRows();

        const allRowCombinations = horizontal.concat(vertical, diaganol);

        let winner = false
        allRowCombinations.forEach((element) => {
            if (element[0] === 'X' && element[1] === 'X' && element[2] === 'X') {
                winner = 'X';
            } else if (element[0] === 'O' && element[1] === 'O' && element[2] === 'O') {
                winner = 'O';
            }
        });
        return winner;

    };

    const congratulateWinner = (winner) => {
        if (winner === 'X') {
            console.log(`Congratulations, ${player1.playerName} wins!`)
        } else if (winner === 'O') {
            console.log(`Congratulations, ${player2.playerName} wins!`)
        };
    };

    const gameTurn = (input, component, currentPlayer) => {
        gameBoard.updateBoard(input, component);
        gameEnd = gameOver();
        if (gameEnd !== false) {
            congratulateWinner(component);
            currentPlayer = false;
        } else {
            if (currentPlayer === player1) {
                currentPlayer = player2;
            } else if (currentPlayer === player2) {
                currentPlayer = player1;
            };
        };
        return currentPlayer;
    };


    const playGame = () => {
        player1 = createPlayer('Cole', 'X');
        player2 = createPlayer('Alex', 'O');

        let currentPlayer = player1;
        let gameEnd = false;
        let spaces = document.querySelectorAll('.board-space');
        spaces.forEach(space => {
            space.addEventListener('click', function clickButton() {
                currentPlayer = gameTurn(space.dataset.value, currentPlayer.playerComponent, currentPlayer);
                space.removeEventListener('click', clickButton);
                if (currentPlayer === false) {
                    spaces.forEach(space => {
                        space.removeEventListener('click', clickButton);
                    });
                };
            });
        });
            console.log(gameBoard.displayGameBoard());
            gameEnd = gameOver();
            console.log(gameEnd);
    };

    return { gameOver, playGame, congratulateWinner };
})();





function createPlayer (name, component) {
    const playerName = name;
    const playerComponent = component;

    return { playerName, playerComponent };
};





const contentDisplay = (function () {

    const updateBrowserDisplay = () => {
        horizontalRows = gameBoard.horizontalRows();
        let topLeft = document.querySelector('#top-left');
        topLeft.textContent = horizontalRows[0][0];
        let topMiddle = document.querySelector('#top-middle');
        topMiddle.textContent = horizontalRows[0][1];
        let topRight = document.querySelector('#top-right');
        topRight.textContent = horizontalRows[0][2];
        let middleLeft = document.querySelector('#middle-left');
        middleLeft.textContent = horizontalRows[1][0];
        let middleCenter = document.querySelector('#middle-center');
        middleCenter.textContent = horizontalRows[1][1];
        let middleRight = document.querySelector('#middle-right');
        middleRight.textContent = horizontalRows[1][2];
        let bottomLeft = document.querySelector('#bottom-left');
        bottomLeft.textContent = horizontalRows[2][0];
        let bottomMiddle = document.querySelector('#bottom-middle');
        bottomMiddle.textContent = horizontalRows[2][1];
        let bottomRight = document.querySelector('#bottom-right');
        bottomRight.textContent = horizontalRows[2][2];
    };

    const startGame = (function () {
        startGameButton = document.querySelector('#start-game');
        startGameButton.addEventListener('click', () => {
            gameFlow.playGame();
        });
    });

    return { updateBrowserDisplay, startGame };
})();



contentDisplay.startGame();