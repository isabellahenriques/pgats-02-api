/**
 * Utilitário para validar consistência entre Swagger descriptions e respostas reais da API
 */

class SwaggerValidator {
    constructor(swaggerSpec) {
        this.swaggerSpec = swaggerSpec;
    }

    /**
     * Valida se todas as descriptions estão definidas
     */
    validateDescriptionsExist() {
        const errors = [];
        const paths = this.swaggerSpec.paths;
        
        Object.keys(paths).forEach(path => {
            Object.keys(paths[path]).forEach(method => {
                const responses = paths[path][method].responses;
                
                Object.keys(responses).forEach(statusCode => {
                    const response = responses[statusCode];
                    
                    if (!response.description) {
                        errors.push(`Falta description para ${method.toUpperCase()} ${path} - Status ${statusCode}`);
                    } else if (response.description.trim().length === 0) {
                        errors.push(`Description vazia para ${method.toUpperCase()} ${path} - Status ${statusCode}`);
                    }
                });
            });
        });
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Valida se as descriptions seguem um padrão consistente
     */
    validateDescriptionPatterns() {
        const errors = [];
        const paths = this.swaggerSpec.paths;
        
        Object.keys(paths).forEach(path => {
            Object.keys(paths[path]).forEach(method => {
                const responses = paths[path][method].responses;
                
                Object.keys(responses).forEach(statusCode => {
                    const description = responses[statusCode].description;
                    
                    // Verificar se começa com maiúscula
                    if (description && !/^[A-Z]/.test(description)) {
                        errors.push(`Description deve começar com maiúscula: ${method.toUpperCase()} ${path} - Status ${statusCode}`);
                    }
                    
                    // Verificar se termina com ponto (opcional)
                    if (description && !description.endsWith('.') && description.length > 10) {
                        console.warn(`Considerar adicionar ponto final: ${method.toUpperCase()} ${path} - Status ${statusCode}`);
                    }
                });
            });
        });
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Gera relatório de validação
     */
    generateValidationReport() {
        const descriptionsValidation = this.validateDescriptionsExist();
        const patternsValidation = this.validateDescriptionPatterns();
        
        return {
            descriptions: descriptionsValidation,
            patterns: patternsValidation,
            overallValid: descriptionsValidation.isValid && patternsValidation.isValid
        };
    }
}

module.exports = SwaggerValidator;
