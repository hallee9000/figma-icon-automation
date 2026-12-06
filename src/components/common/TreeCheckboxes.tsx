import { useState, useEffect, type ReactNode } from 'react';
import Checkbox from './Checkbox';

type TreeItem = {
  key: string;
  label: ReactNode;
  children?: TreeItem[];
};

type CheckedItems = Record<string, boolean>;

type CheckboxTreeProps = {
  data: TreeItem[];
  checkedItems: CheckedItems;
  onChange: (key: string, checked: boolean, children?: TreeItem[]) => void;
};

const Checkboxs = ({ data, checkedItems, onChange }: CheckboxTreeProps) => {
  return (
    <div>
      {data.map(({ key, label, children }) => (
        <div key={key}>
          <Checkbox
            checked={Boolean(checkedItems[key])}
            indeterminate={checkedItems[key + '-indeterminate']}
            onChange={(e) => onChange(key, e.target.checked, children)}
          >{ label }</Checkbox>
          {!!children && (
            <div style={{ marginLeft: '18px' }}>
              <Checkboxs
                data={children}
                checkedItems={checkedItems}
                onChange={onChange}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

type TreeCheckboxesProps = {
  data: TreeItem[],
  checkedKeys?: string[],
  onChange?: (checkedKeys: string[]) => void
}

const TreeCheckboxes = ({ data, checkedKeys, onChange }: TreeCheckboxesProps) => {
  // {
  //   key: true, 该项选中
  //   key-indeterminate: true 该项部分选中
  // }
  const [checkedItems, setCheckedItems] = useState(() => getDefaultCheckedItems(data, checkedKeys ?? []));

  const handleCheckboxChange: CheckboxTreeProps['onChange'] = (key, checked, children) => {
    const updatedCheckedItems = { ...checkedItems, [key]: checked };

    // Update the checked status of the children recursively
    const updateChildrenCheckedStatus = (children?: TreeItem[]) => {
      if (children) {
        for (const child of children) {
          updatedCheckedItems[child.key] = checked;
          updateChildrenCheckedStatus(child.children);
        }
      }
    };
    updateChildrenCheckedStatus(children);

    updateParentCheckedStatus(data, updatedCheckedItems);

    if (onChange) {
      onChange(Object.keys(updatedCheckedItems).filter(key => !key.endsWith('-indeterminate') && updatedCheckedItems[key]))
    }
    setCheckedItems(updatedCheckedItems);
  };

  useEffect(() => {
    if (checkedKeys) setCheckedItems(getDefaultCheckedItems(data, checkedKeys));
  }, [checkedKeys, data])

  return <Checkboxs
    data={data}
    checkedItems={checkedItems}
    onChange={handleCheckboxChange}
  />
}

function getDefaultCheckedItems(data: TreeItem[], checkedKeys: string[]) {
  const defaultCheckedItems: CheckedItems = Object.create(null);
  // 从上至下递归，若父级在 checkedKeys 中，则递归设置所有子级为 true
  function updateItemsByParent(items: TreeItem[], checkedKeys: string[] | true) {
    for (const item of items) {
      if (checkedKeys === true || checkedKeys.includes(item.key)) {
        // 先设置该项为 true
        defaultCheckedItems[item.key] = true;
        if (item.children) {
          // 再递归设置所有子项为 true
          updateItemsByParent(item.children, true)
        }
      } else {
        if (item.children) {
          updateItemsByParent(item.children, checkedKeys);
        }
      }
    }
  }
  updateItemsByParent(data, checkedKeys)
  updateParentCheckedStatus(data, defaultCheckedItems)
  return defaultCheckedItems
}

function updateParentCheckedStatus(items: TreeItem[], checkedItems: CheckedItems) {
  for (const { key, children } of items) {
    if (!children?.length) continue;

    updateParentCheckedStatus(children, checkedItems);
    const allChildrenChecked = children.every(child => checkedItems[child.key]);
    const someChildrenChecked = children.some(child => checkedItems[child.key] || checkedItems[child.key + '-indeterminate']);
    checkedItems[key] = allChildrenChecked;
    checkedItems[key + '-indeterminate'] = !allChildrenChecked && someChildrenChecked;
  }
}

export default TreeCheckboxes;
