<?php

class InvestorService
{
    private $crm;

    public function __construct()
    {
        require_once __DIR__ . '/EspoCRMService.php';
        $this->crm = new EspoCRMService();
    }

    public function getAll()
    {
        return $this->crm->get('CInvestor');
    }

    public function getById($id)
    {
        return $this->crm->get('CInvestor/' . urlencode($id));
    }

    public function create($data)
    {
        return $this->crm->post('CInvestor', $data);
    }

    public function update($id, $data)
    {
        return $this->crm->put('CInvestor/' . urlencode($id), $data);
    }

    public function delete($id)
    {
        return $this->crm->delete('CInvestor/' . urlencode($id));
    }
}
