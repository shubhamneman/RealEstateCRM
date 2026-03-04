import mockData from '../../mock/data.json';
import { Lead } from '../types';

const MOCK_OTP = '1234';
const MOCK_TOKEN = 'mock_auth_token_12345';

class MockApiService {
  private leads: Lead[] = mockData.leads as Lead[];

  async login(email: string, otp: string): Promise<{ token: string }> {
    await this.delay(800);
    if (otp === MOCK_OTP) {
      return { token: MOCK_TOKEN };
    }
    throw new Error('Invalid OTP');
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new MockApiService();
