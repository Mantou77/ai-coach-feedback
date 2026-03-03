import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './FieldSelector.css';

// 字段配置类型
interface FieldConfigItem {
  label: string;
  group: 'student' | 'coach' | 'time';
  default: boolean;
  onlyDislike?: boolean;
}

interface FieldSelectorProps {
  /** 页面类型：'like' 点赞明细 / 'dislike' 点踩明细 */
  pageType?: 'like' | 'dislike';
  /** 存储key，用于localStorage */
  storageKey?: string;
  /** 字段变化回调 */
  onChange?: (fields: string[]) => void;
}

// 字段配置
const fieldConfig: Record<string, FieldConfigItem> = {
  // 学员信息类
  studentName: { label: '学员名称', group: 'student', default: true },
  email: { label: '邮箱', group: 'student', default: false },
  account: { label: '账号', group: 'student', default: false },
  mobile: { label: '手机号码', group: 'student', default: false },
  department: { label: '部门', group: 'student', default: false },
  employeeNo: { label: '工号', group: 'student', default: false },
  position: { label: '岗位', group: 'student', default: false },
  rank: { label: '职级', group: 'student', default: false },
  tags: { label: '标签', group: 'student', default: false },
  verifyStatus: { label: '验证状态', group: 'student', default: false },
  jobStatus: { label: '在职状态', group: 'student', default: false },
  assessStatus: { label: '考核状态', group: 'student', default: false },
  personCode: { label: '人员编码', group: 'student', default: false },

  // 陪练信息类
  sceneName: { label: '场景名称', group: 'coach', default: true },
  taskType: { label: '任务类型', group: 'coach', default: true },
  feedbackType: { label: '反馈类型', group: 'coach', default: true },
  aiRole: { label: 'AI角色', group: 'coach', default: false },

  // 时间信息类
  feedbackTime: { label: '时间', group: 'time', default: true },

  // 点踩明细特有字段
  questionCategory: { label: '问题类别', group: 'coach', default: false, onlyDislike: true },
  questionDesc: { label: '问题描述', group: 'coach', default: false, onlyDislike: true }
};

// 获取默认字段
const getDefaultFields = (pageType: 'like' | 'dislike'): string[] => {
  return Object.keys(fieldConfig).filter(key => {
    const config = fieldConfig[key];
    return config.default && (!config.onlyDislike || pageType === 'dislike');
  });
};

const FieldSelector: React.FC<FieldSelectorProps> = ({
  pageType = 'like',
  storageKey = 'feedbackFieldSettings',
  onChange
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFields, setSelectedFields] = useState<string[]>([]);

  // 从 localStorage 读取保存的设置
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // 过滤掉当前页面不支持的字段
        const validFields = parsed.filter((key: string) => fieldConfig[key]);
        setSelectedFields(validFields);
        onChange?.(validFields);
      } catch {
        const defaults = getDefaultFields(pageType);
        setSelectedFields(defaults);
        onChange?.(defaults);
      }
    } else {
      const defaults = getDefaultFields(pageType);
      setSelectedFields(defaults);
      onChange?.(defaults);
    }
  }, [pageType, storageKey, onChange]);

  // 按分组获取字段
  const groupedFields = useMemo(() => {
    const groups: Record<string, Array<{ key: string } & FieldConfigItem>> = {
      student: [],
      coach: [],
      time: []
    };

    Object.entries(fieldConfig).forEach(([key, config]) => {
      // 跳过快照特有的字段（如果不是点踩页面）
      if (config.onlyDislike && pageType !== 'dislike') {
        return;
      }
      groups[config.group].push({ key, ...config });
    });

    return groups;
  }, [pageType]);

  // 切换下拉面板
  const toggleDropdown = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  // 关闭下拉面板
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  // 切换字段选择
  const toggleField = useCallback((fieldKey: string) => {
    setSelectedFields(prev => {
      const newFields = prev.includes(fieldKey)
        ? prev.filter(f => f !== fieldKey)
        : [...prev, fieldKey];

      // 保存到 localStorage
      localStorage.setItem(storageKey, JSON.stringify(newFields));

      // 触发回调
      onChange?.(newFields);

      return newFields;
    });
  }, [storageKey, onChange]);

  // 重置字段
  const resetFields = useCallback(() => {
    const defaults = getDefaultFields(pageType);
    setSelectedFields(defaults);
    localStorage.setItem(storageKey, JSON.stringify(defaults));
    onChange?.(defaults);
  }, [pageType, storageKey, onChange]);

  // 获取时间字段的显示文本
  const getTimeLabel = () => {
    return pageType === 'like' ? '点赞时间' : '点踩时间';
  };

  return (
    <div className="field-selector">
      {/* 触发按钮 */}
      <button
        className={`field-selector-btn ${isOpen ? 'active' : ''}`}
        onClick={toggleDropdown}
      >
        <span className="icon">☰</span>
        <span>显示字段</span>
        <span className="arrow">▼</span>
      </button>

      {/* 遮罩层 */}
      {isOpen && <div className="field-dropdown-overlay" onClick={closeDropdown} />}

      {/* 下拉面板 */}
      {isOpen && (
        <div className="field-dropdown">
          <div className="field-dropdown-header">
            <span className="field-dropdown-title">显示字段</span>
            <span className="field-dropdown-reset" onClick={resetFields}>
              重置
            </span>
          </div>

          {/* 学员信息组 */}
          <div className="field-group">
            <div className="field-group-title">学员信息</div>
            {groupedFields.student.map(field => (
              <label
                key={field.key}
                className="field-option"
                onClick={() => toggleField(field.key)}
              >
                <input
                  type="checkbox"
                  checked={selectedFields.includes(field.key)}
                  onChange={() => toggleField(field.key)}
                  onClick={e => e.stopPropagation()}
                />
                <span>{field.label}</span>
                {field.default && <span className="default-tag">默认</span>}
              </label>
            ))}
          </div>

          {/* 陪练信息组 */}
          <div className="field-group">
            <div className="field-group-title">陪练信息</div>
            {groupedFields.coach.map(field => (
              <label
                key={field.key}
                className="field-option"
                onClick={() => toggleField(field.key)}
              >
                <input
                  type="checkbox"
                  checked={selectedFields.includes(field.key)}
                  onChange={() => toggleField(field.key)}
                  onClick={e => e.stopPropagation()}
                />
                <span>{field.label}</span>
                {field.default && <span className="default-tag">默认</span>}
              </label>
            ))}
          </div>

          {/* 时间信息组 */}
          <div className="field-group">
            <div className="field-group-title">时间信息</div>
            {groupedFields.time.map(field => (
              <label
                key={field.key}
                className="field-option"
                onClick={() => toggleField(field.key)}
              >
                <input
                  type="checkbox"
                  checked={selectedFields.includes(field.key)}
                  onChange={() => toggleField(field.key)}
                  onClick={e => e.stopPropagation()}
                />
                <span>{getTimeLabel()}</span>
                {field.default && <span className="default-tag">默认</span>}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FieldSelector;
