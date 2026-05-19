import { StyleSheet } from 'react-native';

export const chatRoomStyles = StyleSheet.create({
  // CONTAINER PRINCIPAL
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,

    backgroundColor: 'rgba(10,10,10,0.80)',

    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,214,0,0.15)',
  },

  // BOTÕES HEADER
  headerButton: {
    backgroundColor: '#FFD600',

    paddingHorizontal: 14,
    paddingVertical: 10,

    borderRadius: 14,

    minWidth: 75,

    alignItems: 'center',
    justifyContent: 'center',
  },

  // TEXTO BOTÃO HEADER
  headerButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '700',
  },

  // CENTRO HEADER
  headerCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // TÍTULO HEADER
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // STATUS CONEXÃO
  connectionStatus: {
    color: '#FFD600',
    fontSize: 12,
    marginTop: 4,
    opacity: 0.9,
  },

  // LISTA DE MENSAGENS
  messagesList: {
    flex: 1,
  },

  // CONTEÚDO LISTA
  messagesContent: {
    padding: 16,
    paddingBottom: 30,
  },

  // ÁREA INPUT
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',

    paddingHorizontal: 16,
    paddingVertical: 14,

    backgroundColor: 'rgba(10,10,10,0.82)',

    borderTopWidth: 1,
    borderTopColor: 'rgba(255,214,0,0.10)',
  },

  // INPUT TEXTO
  textInput: {
    flex: 1,

    backgroundColor: 'rgba(20,20,20,0.92)',

    color: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255,214,0,0.15)',

    borderRadius: 24,

    paddingHorizontal: 18,
    paddingVertical: 14,

    marginRight: 12,

    maxHeight: 110,

    fontSize: 16,
  },

  // BOTÃO ENVIAR
  sendButton: {
    width: 52,
    height: 52,

    borderRadius: 26,

    backgroundColor: '#FFD600',

    alignItems: 'center',
    justifyContent: 'center',
  },

  // BOTÃO DESABILITADO
  sendButtonDisabled: {
    backgroundColor: '#444444',
  },

  // TEXTO BOTÃO ENVIAR
  sendButtonText: {
    color: '#000000',
    fontSize: 20,
    fontWeight: '800',
  },
});