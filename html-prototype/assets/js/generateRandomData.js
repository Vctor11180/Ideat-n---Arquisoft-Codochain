// Función auxiliar para generar datos aleatorios (separada para reutilizar)
function generateRandomData() {
    const names = ['María González', 'Carlos Rodríguez', 'Ana Martínez', 'Luis Fernández', 'Sofia López'];
    const companies = ['TechStart SRL', 'Comercial Andina', 'InnovaBolivia', 'Servicios Globales', 'Distribuidora La Paz'];
    const countries = ['Bolivia', 'Chile', 'Argentina', 'Perú', 'Colombia'];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomCompany = companies[Math.floor(Math.random() * companies.length)];
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    
    return {
        name: randomName,
        company: randomCompany,
        country: randomCountry,
        email: randomName.toLowerCase().replace(' ', '.') + '@' + randomCompany.toLowerCase().replace(' ', '') + '.com'
    };
}

// Exportar si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateRandomData };
}

