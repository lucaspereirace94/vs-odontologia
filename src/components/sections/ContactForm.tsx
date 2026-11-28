'use client';

import { useState } from 'react';
import { Send, CheckCircle, User, Baby } from 'lucide-react';
import { clinicConfig } from '@/config/clinic';

type PatientType = '' | 'adulto' | 'crianca';

interface FormData {
  professional: string;
  patientType: PatientType;
  responsibleName: string;
  patientName: string;
  phone: string;
  childName: string;
  childAge: string;
  service: string;
  preferredDay: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const formatPhone = (value: string) => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 2) return numbers.replace(/^(\d{0,2})/, '($1');
  if (numbers.length <= 7) return numbers.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
  return numbers.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3').substring(0, 15);
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    professional: '',
    patientType: '',
    responsibleName: '',
    patientName: '',
    phone: '',
    childName: '',
    childAge: '',
    service: '',
    preferredDay: '',
    preferredTime: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.professional) newErrors.professional = 'Selecione uma profissional';
    if (!formData.patientType) newErrors.patientType = 'Selecione o tipo de paciente';
    
    if (formData.patientType === 'adulto') {
      if (!formData.patientName.trim()) newErrors.patientName = 'Nome do paciente é obrigatório';
    } else if (formData.patientType === 'crianca') {
      if (!formData.responsibleName.trim()) newErrors.responsibleName = 'Nome do responsável é obrigatório';
      if (!formData.childName.trim()) newErrors.childName = 'Nome da criança é obrigatório';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório';
    } else if (!/^\(\d{2}\)\s\d{5}-\d{4}$/.test(formData.phone)) {
      newErrors.phone = 'Telefone inválido. Use o formato: (XX) XXXXX-XXXX';
    }

    if (!formData.service) newErrors.service = 'Selecione um serviço';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    let whatsappMessage = `*Nova Solicitação de Agendamento - VS Odontologia*\n\n`;
    whatsappMessage += `*Profissional de Preferência:* ${formData.professional}\n`;
    whatsappMessage += `*Tipo de Atendimento:* ${formData.patientType === 'adulto' ? 'Adulto' : 'Criança'}\n`;

    if (formData.patientType === 'adulto') {
      whatsappMessage += `*Nome do Paciente:* ${formData.patientName}\n`;
    } else {
      whatsappMessage += `*Nome do Responsável:* ${formData.responsibleName}\n`;
      whatsappMessage += `*Nome da Criança:* ${formData.childName}\n`;
      whatsappMessage += `*Idade da Criança:* ${formData.childAge || 'Não informado'}\n`;
    }

    whatsappMessage += `*Telefone:* ${formData.phone}\n`;
    whatsappMessage += `*Serviço Desejado:* ${formData.service}\n`;
    whatsappMessage += `*Preferência de Dia:* ${formData.preferredDay || 'Não informado'}\n`;
    whatsappMessage += `*Preferência de Horário:* ${formData.preferredTime || 'Não informado'}\n\n`;
    whatsappMessage += `*Mensagem Adicional:*\n${formData.message || 'Nenhuma'}\n\n`;
    whatsappMessage += `---\n_Enviado pelo site vsodontologia.com.br_`;

    const whatsappUrl = `https://wa.me/${clinicConfig.contact.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);
    
    setTimeout(() => {
      setFormData({ 
        professional: '', 
        patientType: '', 
        responsibleName: '', 
        patientName: '', 
        phone: '', 
        childName: '', 
        childAge: '', 
        service: '', 
        preferredDay: '', 
        preferredTime: '', 
        message: '' 
      });
      setIsSubmitted(false);
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;
    if (name === 'phone') formattedValue = formatPhone(value);

    setFormData(prev => ({ ...prev, [name]: formattedValue }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handlePatientTypeChange = (type: PatientType) => {
    setFormData(prev => ({ ...prev, patientType: type }));
    if (errors.patientType) setErrors(prev => ({ ...prev, patientType: '' }));
  };

  if (isSubmitted) {
    return (
      <section id="contato" className="py-20 bg-azul-claro/30">
        <div className="container-custom max-w-2xl">
          <div className="bg-white p-12 rounded-3xl shadow-lg text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h3 className="font-display text-2xl font-bold text-azul-profundo mb-4">Solicitação Enviada!</h3>
            <p className="text-cinza-azulado leading-relaxed">Sua solicitação foi encaminhada para nosso WhatsApp. Em breve entraremos em contato.</p>
            <p className="text-sm text-cinza-azulado/70 mt-4"><strong>Atenção:</strong> O agendamento só será confirmado após retorno da clínica.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="py-20 bg-azul-claro/30">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-white text-azul-profundo text-sm font-semibold rounded-full border border-azul-pastel mb-4">Agendamento</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-azul-profundo mb-4">Solicite seu agendamento</h2>
          <p className="text-cinza-azulado text-lg">Preencha o formulário abaixo e enviaremos sua solicitação diretamente para nosso WhatsApp.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-10 rounded-3xl shadow-lg space-y-6">
          
          {/* Seleção de Profissional */}
          <div>
            <label htmlFor="professional" className="block text-sm font-semibold text-azul-profundo mb-2">Profissional de Preferência *</label>
            <select id="professional" name="professional" value={formData.professional} onChange={handleChange} className={`w-full px-4 py-3 rounded-lg border ${errors.professional ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors bg-white`}>
              <option value="">Selecione a profissional</option>
              {clinicConfig.professionals.map((prof, index) => (
                <option key={index} value={prof.name}>{prof.name} ({prof.cro})</option>
              ))}
            </select>
            {errors.professional && <p className="text-red-500 text-sm mt-1">{errors.professional}</p>}
          </div>

          {/* Seleção do Tipo de Paciente */}
          <div>
            <label className="block text-sm font-semibold text-azul-profundo mb-3">Tipo de Atendimento *</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handlePatientTypeChange('adulto')}
                className={`flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
                  formData.patientType === 'adulto'
                    ? 'border-azul-medio bg-azul-medio/10 text-azul-profundo'
                    : 'border-azul-claro bg-white text-cinza-azulado hover:border-azul-medio/50'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="font-semibold">Adulto</span>
              </button>
              <button
                type="button"
                onClick={() => handlePatientTypeChange('crianca')}
                className={`flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
                  formData.patientType === 'crianca'
                    ? 'border-azul-medio bg-azul-medio/10 text-azul-profundo'
                    : 'border-azul-claro bg-white text-cinza-azulado hover:border-azul-medio/50'
                }`}
              >
                <Baby className="w-5 h-5" />
                <span className="font-semibold">Criança</span>
              </button>
            </div>
            {errors.patientType && <p className="text-red-500 text-sm mt-2">{errors.patientType}</p>}
          </div>

          {/* Campos para ADULTO */}
          {formData.patientType === 'adulto' && (
            <>
              <div>
                <label htmlFor="patientName" className="block text-sm font-semibold text-azul-profundo mb-2">Nome do Paciente *</label>
                <input type="text" id="patientName" name="patientName" value={formData.patientName} onChange={handleChange} className={`w-full px-4 py-3 rounded-lg border ${errors.patientName ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors`} placeholder="Seu nome completo" />
                {errors.patientName && <p className="text-red-500 text-sm mt-1">{errors.patientName}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-azul-profundo mb-2">Telefone / WhatsApp *</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} maxLength={15} className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors`} placeholder="(XX) XXXXX-XXXX" />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-azul-profundo mb-2">Serviço Desejado *</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} className={`w-full px-4 py-3 rounded-lg border ${errors.service ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors bg-white`}>
                  <option value="">Selecione um serviço</option>
                  {clinicConfig.services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
                {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="preferredDay" className="block text-sm font-semibold text-azul-profundo mb-2">Preferência de Dia (opcional)</label>
                  <input type="text" id="preferredDay" name="preferredDay" value={formData.preferredDay} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors" placeholder="Ex: Terça-feira" />
                </div>
                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-semibold text-azul-profundo mb-2">Preferência de Horário (opcional)</label>
                  <input type="text" id="preferredTime" name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors" placeholder="Ex: Manhã" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-azul-profundo mb-2">Mensagem Adicional (opcional)</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors resize-none" placeholder="Alguma informação adicional?" />
              </div>
            </>
          )}

          {/* Campos para CRIANÇA */}
          {formData.patientType === 'crianca' && (
            <>
              <div>
                <label htmlFor="responsibleName" className="block text-sm font-semibold text-azul-profundo mb-2">Nome do Responsável *</label>
                <input type="text" id="responsibleName" name="responsibleName" value={formData.responsibleName} onChange={handleChange} className={`w-full px-4 py-3 rounded-lg border ${errors.responsibleName ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors`} placeholder="Seu nome completo" />
                {errors.responsibleName && <p className="text-red-500 text-sm mt-1">{errors.responsibleName}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-azul-profundo mb-2">Telefone / WhatsApp *</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} maxLength={15} className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors`} placeholder="(XX) XXXXX-XXXX" />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="childName" className="block text-sm font-semibold text-azul-profundo mb-2">Nome da Criança *</label>
                  <input type="text" id="childName" name="childName" value={formData.childName} onChange={handleChange} className={`w-full px-4 py-3 rounded-lg border ${errors.childName ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors`} placeholder="Nome da criança" />
                  {errors.childName && <p className="text-red-500 text-sm mt-1">{errors.childName}</p>}
                </div>
                <div>
                  <label htmlFor="childAge" className="block text-sm font-semibold text-azul-profundo mb-2">Idade da Criança (opcional)</label>
                  <input type="text" id="childAge" name="childAge" value={formData.childAge} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors" placeholder="Ex: 5 anos" />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-azul-profundo mb-2">Serviço Desejado *</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} className={`w-full px-4 py-3 rounded-lg border ${errors.service ? 'border-red-500' : 'border-azul-claro'} focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors bg-white`}>
                  <option value="">Selecione um serviço</option>
                  {clinicConfig.services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
                {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="preferredDay" className="block text-sm font-semibold text-azul-profundo mb-2">Preferência de Dia (opcional)</label>
                  <input type="text" id="preferredDay" name="preferredDay" value={formData.preferredDay} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors" placeholder="Ex: Terça-feira" />
                </div>
                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-semibold text-azul-profundo mb-2">Preferência de Horário (opcional)</label>
                  <input type="text" id="preferredTime" name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors" placeholder="Ex: Manhã" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-azul-profundo mb-2">Mensagem Adicional (opcional)</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-lg border border-azul-claro focus:outline-none focus:ring-2 focus:ring-azul-medio transition-colors resize-none" placeholder="Alguma informação adicional sobre a criança?" />
              </div>
            </>
          )}

          {/* Botão de Envio (só aparece quando o tipo de paciente é selecionado) */}
          {formData.patientType && (
            <>
              <button type="submit" className="btn-primary w-full text-base py-4">
                <Send className="w-5 h-5 mr-2" /> Enviar solicitação de agendamento
              </button>
              <p className="text-xs text-cinza-azulado/70 text-center">Ao enviar, você será redirecionado para o WhatsApp da clínica com os dados preenchidos.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}