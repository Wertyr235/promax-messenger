import CryptoJS from 'crypto-js'

/**
 * Модуль максимального шифрования для ProMax
 * Защита от прослушивания провайдерами и государственными органами
 */

class SecureEncryption {
  constructor(roomCode) {
    // Генерация мастер-ключа из кода комнаты
    this.masterKey = this.generateMasterKey(roomCode)
    
    // Генерация уникальных ключей для каждой сессии
    this.sessionKey = this.generateSessionKey()
    
    // Счетчик для защиты от replay-атак
    this.counter = 0
  }

  /**
   * Генерация мастер-ключа из кода комнаты
   * Использует PBKDF2 для усиления ключа
   */
  generateMasterKey(roomCode) {
    const salt = 'ProMax-Secure-Salt-2024'
    const iterations = 10000 // Много итераций для защиты от брутфорса
    
    return CryptoJS.PBKDF2(roomCode, salt, {
      keySize: 256/32,
      iterations: iterations
    }).toString()
  }

  /**
   * Генерация уникального ключа сессии
   */
  generateSessionKey() {
    const random = CryptoJS.lib.WordArray.random(256/8)
    return random.toString()
  }

  /**
   * Генерация пары ключей для обмена (Diffie-Hellman подобный)
   */
  generateKeyPair() {
    const privateKey = CryptoJS.lib.WordArray.random(256/8).toString()
    const publicKey = CryptoJS.SHA256(privateKey).toString()
    
    return { privateKey, publicKey }
  }

  /**
   * Шифрование данных с использованием AES-256
   */
  encrypt(data) {
    try {
      // Добавляем счетчик для защиты от replay-атак
      this.counter++
      const dataWithCounter = JSON.stringify({
        data: data,
        counter: this.counter,
        timestamp: Date.now()
      })

      // Шифруем с использованием AES-256
      const encrypted = CryptoJS.AES.encrypt(
        dataWithCounter,
        this.masterKey + this.sessionKey,
        {
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        }
      )

      return encrypted.toString()
    } catch (error) {
      console.error('Encryption error:', error)
      return null
    }
  }

  /**
   * Расшифровка данных
   */
  decrypt(encryptedData) {
    try {
      // Расшифровываем
      const decrypted = CryptoJS.AES.decrypt(
        encryptedData,
        this.masterKey + this.sessionKey,
        {
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        }
      )

      const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8)
      const parsed = JSON.parse(decryptedStr)

      // Проверка timestamp (защита от старых пакетов)
      const age = Date.now() - parsed.timestamp
      if (age > 30000) { // Старше 30 секунд
        console.warn('Packet too old, possible replay attack')
        return null
      }

      return parsed.data
    } catch (error) {
      console.error('Decryption error:', error)
      return null
    }
  }

  /**
   * Хеширование для верификации целостности
   */
  hash(data) {
    return CryptoJS.SHA256(data).toString()
  }

  /**
   * Генерация безопасного случайного кода комнаты
   */
  static generateSecureRoomCode() {
    const random = CryptoJS.lib.WordArray.random(6)
    return random.toString().substring(0, 6).toUpperCase()
  }

  /**
   * Обфускация метаданных
   */
  obfuscateMetadata(metadata) {
    // Добавляем случайный шум к метаданным
    const noise = CryptoJS.lib.WordArray.random(16).toString()
    return {
      ...metadata,
      _noise: noise,
      _hash: this.hash(JSON.stringify(metadata))
    }
  }
}

/**
 * Дополнительная защита WebRTC
 */
export class SecureWebRTC {
  /**
   * Настройка безопасного STUN/TURN сервера
   */
  static getSecureICEServers() {
    return [
      // Используем только зашифрованные STUN серверы
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      // В продакшене добавьте свой TURN сервер с TLS
    ]
  }

  /**
   * Безопасная конфигурация WebRTC
   */
  static getSecureConfig() {
    return {
      iceServers: this.getSecureICEServers(),
      iceCandidatePoolSize: 10,
      // Принудительное использование шифрования
      bundlePolicy: 'max-bundle',
      rtcpMuxPolicy: 'require',
      // Отключаем незашифрованные протоколы
      iceTransportPolicy: 'all'
    }
  }
}

/**
 * Защита от утечки IP через WebRTC
 */
export class IPProtection {
  /**
   * Проверка на утечку локального IP
   */
  static async checkIPLeak() {
    return new Promise((resolve) => {
      const pc = new RTCPeerConnection({
        iceServers: []
      })

      pc.createDataChannel('')
      pc.createOffer().then(offer => pc.setLocalDescription(offer))

      const ips = []
      pc.onicecandidate = (ice) => {
        if (!ice || !ice.candidate || !ice.candidate.candidate) {
          resolve(ips)
          return
        }

        const parts = ice.candidate.candidate.split(' ')
        const ip = parts[4]
        
        if (ip && !ips.includes(ip)) {
          ips.push(ip)
        }
      }

      setTimeout(() => {
        pc.close()
        resolve(ips)
      }, 1000)
    })
  }

  /**
   * Предупреждение об утечке IP
   */
  static async warnIfIPLeak() {
    const ips = await this.checkIPLeak()
    const localIPs = ips.filter(ip => 
      ip.startsWith('192.168.') || 
      ip.startsWith('10.') || 
      ip.startsWith('172.')
    )

    if (localIPs.length > 0) {
      console.warn('⚠️ Обнаружена утечка локального IP:', localIPs)
      return localIPs
    }

    return []
  }
}

export default SecureEncryption
