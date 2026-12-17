import { manualProvider, usernameOf } from '../lib/leetcode';

export const leetcodeUsername = usernameOf(process.env.LEETCODE_USERNAME ?? 'invoid4214');
export const leetcodeProfileUrl = leetcodeUsername ? `https://leetcode.com/u/${leetcodeUsername}/` : undefined;
export const leetcodeSnapshot = leetcodeUsername
  ? manualProvider(process.env.LEETCODE_SNAPSHOT_JSON).read(leetcodeUsername)
  : undefined;