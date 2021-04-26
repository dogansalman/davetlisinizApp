import validate from 'validate.js';

export function Validation(fields_validation) {
      
    const validation_rules = {
        gsm: {
            presence: 
            {
                allowEmpty :false,
                message: 'Gsm numarası giriniz.'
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
        },
        title: {
          presence: {
              allowEmpty :false,
              message: '^Boş bırakılmamalıdır.'
          },
          length: {
            minimum: 6,
            maximum: 140,
            tooShort: '^ Başlık en az %{count} karakter olmalıdır.',
            tooLong: '^Başlık fazla %{count} karakter olmalıdır.'
          }
        },
        description: {
          presence: {
              allowEmpty :false,
              message: '^Boş bırakılmamalıdır.'
          },
          length: {
            minimum: 6,
            maximum: 255,
            tooShort: '^Açıklama en az %{count} karakter olmalıdır.',
            tooLong: '^Açıklama en fazla %{count} karakter olmalıdır.'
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
        resolve(true);
    })
  }