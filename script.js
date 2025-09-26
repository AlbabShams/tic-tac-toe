function GameBoard () {
    const row = 3;
    const column = 3;
    const board = [];

    for (let i = 0; i < row; i++) {
        board[i] = [];
        for (let j = 0; j < column; j++) {
            board[i].push(cell())
        }
    }

    const getBoard = () => board;

    //Checks if the cell is empty and add the current player's marker
    const placeMarker = (row, column, playerMarker) => {
        if (board[row][column].getValue() == " ") {
            board[row][column].addMarker(playerMarker);
        } else {
            console.log("Invalid marker placement");
            return false;
        }

        return [row, column];
    }

    //Print the board with current cell values
    const printBoard = () => {
        const boardWithCurrentValues = board.map((row) => row.map((cell) => cell.getValue()));
        console.log(boardWithCurrentValues);
    }

    return {getBoard, placeMarker, printBoard};
}

function cell () {
    
    let value = " ";

    //Retrieves the current value of cell
    const getValue = () => value;

    //Add marker to the cells
    const addMarker = (playerMarker) => {
        value = playerMarker;
    }

    return {getValue, addMarker};

}

function GameController () {

    const board = GameBoard();
    let gameTracker = 0;
    const players = 
    [
        {
        name: "playerOne",
        marker: "o"
    },

    {
        name: "playerTwo",
        marker: "x"
    }
    ];

    let activePlayer = players[0];

    const switchPlayer = () => {
        activePlayer = activePlayer === players[0]? players[1]:players[0]
    }

    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn.`);
    }

    const playRound = (row, column) => {
        console.log(`Placing ${getActivePlayer().name}'s marker -- ${getActivePlayer().marker} at [${row}, ${column}]`);

        let markerPosition = board.placeMarker(row, column, getActivePlayer().marker);
        // gameTracker = gameTracker+1;

        //check for win
        function checkWinner () {
            let x = markerPosition[0];
            let y = markerPosition[1];
            let currenValue = activePlayer.marker;
            let counterOne = 0;
            let counterTwo = 0;

            //checking horizontally for row = 'x'
            let a = 0;
            while (a >= 0 && a < 2) 
                {   if (board.getBoard()[x][a].getValue()===board.getBoard()[x][a+1].getValue())
                    {
                        counterOne++;
                        a++;
                    } else {
                        a++;
                    }
                }

            //won horizontally for row = 'x'
            if (counterOne === 2) {
                return (`${getActivePlayer().name} won.`);
            }

        

            //checking vertically for col = 'y'
            let b = 0;
            while (b >= 0 && b < 2) {
                if ((board.getBoard()[b][y].getValue()===board.getBoard()[b+1][y].getValue())) {
                    counterTwo++;
                    b++;
                } else {
                    b++;
                }
            }

            //won vertically for col = 'y'
            if (counterTwo === 2) {
                return (`${getActivePlayer().name} won.`);
            }

            //checking diagonally - 1
            if (((board.getBoard()[0][0].getValue() === currenValue) && board.getBoard()[1][1].getValue() === currenValue)
                && (board.getBoard()[2][2].getValue() === currenValue)) {
                return (`${getActivePlayer().name} won.`);
            }

            //checking diagonally - 2
            if (((board.getBoard()[0][2].getValue() === currenValue) && board.getBoard()[1][1].getValue() === currenValue)
                && (board.getBoard()[2][0].getValue() === currenValue)) {
                return (`${getActivePlayer().name} won.`);
            }

        }

            if (markerPosition) {
                let result = checkWinner();
            if (result) {
                printNewRound();
                return result;
            } else {
                switchPlayer();
                printNewRound();
            }
            }
            
    }

    printNewRound();

    return {getActivePlayer, playRound};
    
}

const game = GameController();