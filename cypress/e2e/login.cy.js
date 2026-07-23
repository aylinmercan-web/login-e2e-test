describe('Login Formu', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Başarılı form doldurulduğunda submit edebiliyorum ve success sayfasını açabiliyorum', () => {
    cy.get('#email').type('test@example.com');
    cy.get('#password').type('Sifre123!');
    cy.get('#terms').check();
    cy.get('button[type="submit"]').should('not.be.disabled').click();
    cy.url().should('include', '/success');
  });

  it('email yanlış girildiğinde 1 hata mesajı gösterir ve buton disabled kalır', () => {
    cy.get('#email').type('gecersiz-email');
    cy.get('.error').should('have.length', 1);
    cy.contains('Geçerli bir email adresi giriniz.').should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('email ve password yanlış girildiğinde 2 hata mesajı gösterir', () => {
    cy.get('#email').type('gecersiz-email');
    cy.get('#password').type('123');
    cy.get('.error').should('have.length', 2);
    cy.contains(/Şifre en az 8 karakter/).should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('email ve password doğru ama kurallar kabul edilmediğinde buton disabled kalır', () => {
    cy.get('#email').type('test@example.com');
    cy.get('#password').type('Sifre123!');
    cy.get('button[type="submit"]').should('be.disabled');
  });
});