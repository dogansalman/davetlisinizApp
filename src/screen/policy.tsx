import React from 'react';
import { View, Modal, ScrollView, Linking, StyleSheet } from "react-native";
import { CloseXIcon } from '../components/icons'
import { Button, Text } from "@ui-kitten/components";

export const Policy = (props) => {

    const openLink = (url) => {
        Linking.openURL(url);
    }

    const styles = StyleSheet.create({
        "paragraphy": {
            marginTop: 20,
            marginBottom: 10
        },

    })

    return (
        <Modal animationType="slide" transparent={true} visible={props.showPolicy} onRequestClose={() => { (false) }}>
            <ScrollView style={{ flex: 1, backgroundColor: "transparent" }}>
                <View style={{ backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <Button appearance='ghost' onPress={() => props.setShowPolicy(false)} status='basic' size='medium' accessoryLeft={CloseXIcon}></Button>
                </View>


                <View style={{ flex: 1, backgroundColor: '#fff', padding: 25 }}>
                    <Text category="h5">Gizlilik Politikası</Text>

                    <View style={styles.paragraphy}>
                        <Text>
                            Davetlimsiniz ekibi, Davetlimsiniz uygulamasını ücretsiz uygulama olarak oluşturdu. Bu hizmet, Davetlimsiniz ekibi tarafından ücretsiz olarak sağlanmaktadır ve olduğu gibi kullanılmak üzere tasarlanmıştır.
                        </Text>
                    </View>

                    <View style={styles.paragraphy}>
                        <Text>
                            Bu sayfa, herhangi birinin Davetlimsiniz uygulamasını kullanmaya karar vermesi durumunda kişisel bilgilerin toplanması, kullanılmasına ilişkin politikalar hakkında ziyaretçileri bilgilendirmek için kullanılır.
                        </Text>
                    </View>

                    <View style={styles.paragraphy}>
                        <Text>
                            Davetlimsiniz uygulamasını kullanmayı seçerseniz, bu politikayla ilgili bilgilerin toplanmasını ve kullanılmasını kabul etmiş olursunuz. Toplanan kişisel bilgiler, hizmeti sağlamak ve geliştirmek için kullanılır. Bilgileriniz bu gizlilik politikasında açıklananlar dışında hiç kimseyle paylaşılmayacak ve kullanılmayacaktır.
                        </Text>
                    </View>

                    <View style={styles.paragraphy}>
                        <Text>
                            Bu gizlilik politikasında kullanılan terimler, bu gizlilik politikasında aksi belirtilmedikçe Davetlimsiniz'de erişilebilen hüküm ve koşullarımızdaki anlamlarla aynıdır.
                        </Text>
                    </View>

                    <Text category="h6">Bilgi Toplama ve Kullanma</Text>

                    <View style={styles.paragraphy}>
                        <Text>
                            Daha iyi bir deneyim için, hizmetimizi kullanırken, bize gsm numarası, e-posta, ad, soyad dahil ancak bunlarla sınırlı olmamak üzere belirli kişisel olarak tanımlanabilir bilgileri sağlamanız gerekebilir. İstenilen bilgiler üçüncü taraflarla paylaşılmayacaktır.
                        </Text>
                        <Text>
                            Ancak Davetlimsiniz, sizi tanımlamak için kullanılan bilgileri toplayabilecek üçüncü taraf hizmetlerini kullanabilir.
                        </Text>
                    </View>


                    <Text>
                        Uygulama tarafından kullanılan üçüncü taraf hizmet sağlayıcılarının gizlilik politikasına aşağıdaki bağlantılardan erişebilirsiniz.
                    </Text>

                    <View style={styles.paragraphy}>
                        <View>
                            <Text onPress={() => openLink('https://www.google.com/policies/privacy/')} status='primary'>Google Play Servisleri</Text>
                        </View>
                        <View>
                            <Text onPress={() => openLink('https://www.facebook.com/about/privacy/update/printable')} status='primary'>Facebook</Text>
                        </View>

                    </View>



                    <View style={styles.paragraphy}>
                        <Text category="h6">Günlük Veriler</Text>

                    </View>

                    <Text>
                        Uygulamada bir hata olması durumunda, telefonunuzda Günlük Verileri adı verilen veri ve bilgileri (üçüncü taraf ürünler aracılığıyla) toplanabilir. Bu Günlük Verileri, cihazınızın İnternet Protokolü ("IP") adresi, cihaz adı, işletim sistemi sürümü, Hizmetimi kullanırken uygulamanın yapılandırması, Hizmeti kullanımınızın saati ve tarihi ve diğer istatistikler gibi bilgileri içerebilir.
                    </Text>

                    <View style={styles.paragraphy}>
                        <Text category="h6">Servis Sağlayıcıları</Text>
                    </View>

                    <View style={styles.paragraphy}>
                        <Text>
                            Aşağıdaki nedenlerle üçüncü taraf şirketler ve kişiler ile işbirliği yapabiliriz:
                        </Text>
                    </View>

                    <Text>
                        Hizmetimizi kolaylaştırmak için;
                    </Text>
                    <Text>
                        Hizmeti bizim adımıza sağlamak için;
                    </Text>
                    <Text>
                        Hizmetle ilgili hizmetleri gerçekleştirmek için;
                    </Text>
                    <Text>
                        Hizmetimizin nasıl kullanıldığını analiz etmemize yardımcı olmak için.
                    </Text>

                    <View style={styles.paragraphy}>
                        <Text>
                            Yukarıdaki belirtilen nedenlerle üçüncü tarafların Kişisel Bilgilerinize erişimi olabilir. Sebep, kendilerine verilen görevleri bizim adımıza yerine getirmektir. Ancak, bilgileri başka bir amaçla ifşa etmemek veya kullanmamakla yükümlüdürler.
                        </Text>
                    </View>
                    <View style={styles.paragraphy}>
                        <Text category="h6">Güvenlik</Text>
                    </View>
                    <Text>
                        Bize kişisel bilgilerinizi sağlama konusundaki güveninize değer veriyoruz, bu nedenle bunları korumak için ticari olarak kabul edilebilir yöntemler kullanmaya çalışıyoruz. Ancak internet üzerinden hiçbir aktarım yönteminin veya elektronik depolama yönteminin %100 güvenli ve güvenilir olmadığını ve mutlak güvenliğini garanti edemeyeceğimizi unutmayın.
                    </Text>
                    <View style={styles.paragraphy}>
                        <Text category="h6">Kullanım ve Kişisel Sorumluluklar</Text>
                    </View>
                    <Text>
                        Davetlimsiniz uygulamasını kullanarak yayınladığınız fotoğraf ve metin içerikleri ile ilgili oluşan tüm sorumlulukları kullanıcı taşımaktadır.
                    </Text>
                    <View style={styles.paragraphy}>
                        <Text category="h6">Çocukların Gizliliği ve Güvenliği</Text>
                    </View>
                    <Text>
                        Davetlimsiniz hizmetleri, 18 yaşın altındaki hiç kimseye hitap etmemektedir. 18 yaşın altındaki çocuklardan kişisel olarak tanımlanabilecek bilgileri bilerek toplanmamaktadır. 18 yaşın altındaki bir çocuğun kişisel bilgileri fark edildiğinde, derhal sunucularımızdan silinir. Ebeveyn veya veli iseniz ve çocuğunuzun bize kişisel bilgiler verdiğini biliyorsanız, lütfen iletişime geçin, böylece gerekli işlemler başlatılacaktır.
                    </Text>
                    <View style={styles.paragraphy}>
                        <Text category="h6">Gizlilik Politikasındaki Değişiklikler</Text>
                    </View>
                    <Text>
                        Gizlilik politikamız zaman zaman güncellenebilmektedir. Bu nedenle, herhangi bir değişiklik için bu sayfayı periyodik olarak gözden geçirmeniz önerilir. Yeni gizlilik politikasını bu sayfada yayınlayarak her türlü değişikliği size bildireceğiz.
                    </Text>
                    <View style={styles.paragraphy}>
                        <Text>
                            Bu politika 2021-05-12 tarihinden itibaren geçerlidir
                        </Text>
                    </View>

                    <View style={styles.paragraphy}>
                        <Text category="h6">İletişim</Text>
                    </View>
                    <Text>
                        Gizlilik Politikası ile ilgili herhangi bir sorunuz veya öneriniz varsa, info@davetlimsiniz.com adresinden iletişime geçmekten çekinmeyin.
                    </Text>

                </View>

            </ScrollView>
        </Modal>
    )


}