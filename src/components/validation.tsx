import validate from 'validate.js';

export function Validation(fields_validation) {
      
    const validation_rules = {
        gsm: {
            presence: 
            {
                allowEmpty :false,
                message: 'numarası zorunludur.'
            },
            format: {
              pattern: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
              message: function(value, attribute, validatorOptions, attributes, globalOptions) {
                return validate.format("^%{num} geçerli bir gsm numarası değil.", {
                  num: value
                });
              }
            }
          },
        email: {
            presence: {
                allowEmpty :false,
                message: '^E-posta adresi gerekli.'
            }, 
            email:  { 
                message: '^E-posta adresi geçersiz.'
            }
        },
        required: {
          presence: {
              allowEmpty :false,
              message: '^Lütfen gerekli tüm alanları doldurunuz.'
          }
        },
        password: {
          presence: {
              allowEmpty :false,
              message: '^Boş bırakılmamalıdır.'
          },
          length: {
            minimum: 6,
            tooShort: '^Sifre en az %{count} karakter olmalıdır.'
          }
        }
    }
    return new Promise((resolve, reject) => {
        fields_validation.forEach(f => {
            const r = validate.single(Object.values(f)[0],validation_rules[ String(Object.keys(f))]);
            if(r){
              reject(r[0])
            } 
        })
        resolve();
    })
  }