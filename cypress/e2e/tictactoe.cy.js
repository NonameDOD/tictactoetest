describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  });

  it('divDBTest', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem').should('have.length', 9)
  });

  it('firstClickX', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    for (let index = 0; index < 6; index++) {
      if (index % 2 == 0) {
        cy.get('.elem').eq(index).click()
        cy.get('.elem').eq(index).should('contain', 'X')
      } else {
        cy.get('.elem').eq(index).click()
        cy.get('.elem').eq(index).should('contain', 'O')
      }

    }
  });

  it('sameClick', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    for (let index = 0; index < 2; index++) {
      cy.get('.elem').eq(0).click()
    }
    cy.get('.elem').eq(0).should('contain', 'X')
  });

  it('xVizszintesGyozelem', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [0, 3, 1, 4, 2];
    for (let index = 0; index < sorrend.length; index++) {
        cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      expect(text).to.equal('A győztes: X')
    })
  });
  it('xAtlosGyozelem', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [0, 3, 4, 5, 8];
    for (let index = 0; index < sorrend.length; index++) {
      cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      expect(text).to.equal('A győztes: X')
    })
  });
  it('xAtlosGyozelem', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [0, 2, 3, 4, 6];
    for (let index = 0; index < sorrend.length; index++) {
      cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      expect(text).to.equal('A győztes: X')
    })
  });
  it('oVizszintesGyozelem', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [4, 0, 5, 1, 6,2];
    for (let index = 0; index < sorrend.length; index++) {
      cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      expect(text).to.equal('A győztes: O')
    })
  });
  it('oFuggolegesGyozelem', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [4, 0, 5, 3, 7,6];
    for (let index = 0; index < sorrend.length; index++) {
      cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      expect(text).to.equal('A győztes: O')
    })
  });
  it('oAtlosGyozelem', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [2, 0, 5, 4, 1,8];
    for (let index = 0; index < sorrend.length; index++) {
      cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      expect(text).to.equal('A győztes: O')
    })
  });
  it('dontetlen', function () {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    const sorrend = [0, 1, 2, 3, 5,4,6,8,7];
    for (let index = 0; index < sorrend.length; index++) {
      cy.get('.elem').eq(sorrend[index]).click()
    }
    cy.on('window:alert', (text) => {
      //expect(text).to.equal('')
    })
  });
})